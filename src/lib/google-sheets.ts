import { createSign } from "node:crypto";

let cachedToken: { value: string; expiresAt: number } | null = null;

const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");

/** Signs in as the Google service account and returns a short-lived token. */
async function getAccessToken(signal: AbortSignal): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !privateKey) throw new Error("Google service account credentials are not set");

  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: email,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(privateKey, "base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
    signal,
  });
  const data = await res.json();
  if (!data.access_token) throw new Error(`Google sign-in failed: ${data.error ?? res.status}`);

  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

/**
 * Adds one row below the existing rows of a tab. The spreadsheet must be shared
 * with the service account's email as an editor.
 */
export async function appendRow(spreadsheetId: string, tab: string, values: string[]) {
  const signal = AbortSignal.timeout(20_000);
  const token = await getAccessToken(signal);
  const range = encodeURIComponent(`'${tab}'!A1`);

  // RAW stores text exactly as typed, so "+91..." stays a phone number and
  // nothing a visitor enters can run as a formula.
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [values] }),
      signal,
    },
  );
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(`Google Sheets ${res.status}: ${data?.error?.message ?? "request failed"}`);
  }
}
