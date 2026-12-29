import { appendRow } from "@/lib/google-sheets";

/** Accepted fields and their length limits. Every field is required. */
const LIMITS = {
  name: 80,
  business: 200,
  email: 100,
  phone: 30,
  city: 100,
  website: 200,
  services: 2000,
} as const;

function fail(status: number, error: string) {
  return Response.json({ ok: false, error }, { status });
}

/**
 * Saves a vendor registration to the "Vendors" tab of the Google Sheet in
 * GOOGLE_VENDOR_SHEET_ID. Columns: submitted at (India time), then LIMITS order.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return fail(400, "Invalid request.");
  }

  // Hidden field that only bots fill in. Report success so they don't retry.
  if (body.hp_check) return Response.json({ ok: true });

  const vendor: Record<string, string> = {};
  for (const [name, limit] of Object.entries(LIMITS)) {
    const value = typeof body[name] === "string" ? body[name].replace(/\r\n/g, "\n").trim() : "";
    if (!value) return fail(400, "Please fill in every field.");
    if (value.length > limit) return fail(400, "One of the fields is too long.");
    vendor[name] = value;
  }
  if (!/^\S+@\S+\.\S+$/.test(vendor.email)) {
    return fail(400, "Please enter a valid email address.");
  }

  const sheetId = process.env.GOOGLE_VENDOR_SHEET_ID;
  if (!sheetId) {
    console.error("Vendor registration not saved: GOOGLE_VENDOR_SHEET_ID is not set");
    return fail(503, "Registration is not available right now.");
  }

  try {
    const submittedAt = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" });
    await appendRow(sheetId, "Vendors", [submittedAt, ...Object.values(vendor)]);
  } catch (error) {
    console.error("Vendor registration not saved:", error instanceof Error ? error.message : error);
    return fail(502, "We could not save your details.");
  }

  return Response.json({ ok: true });
}
