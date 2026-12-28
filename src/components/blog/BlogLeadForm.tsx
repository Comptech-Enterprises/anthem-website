"use client";

import { useRef, useState } from "react";
import { ZOHO_ACTION, ZOHO_XMIWTLD, ZOHO_XNQSJSDP } from "../EnquiryForm";

const FIELDS = [
  { name: "Last Name", label: "Name", type: "text", autoComplete: "name", maxLength: 80, required: true },
  { name: "Email", label: "Work email", type: "email", autoComplete: "email", maxLength: 100, required: true },
  { name: "Company", label: "Company (optional)", type: "text", autoComplete: "organization", maxLength: 200, required: false },
  { name: "Mobile", label: "Phone", type: "tel", autoComplete: "tel", maxLength: 30, required: true },
];

/** Short lead form beside blog posts. Sends to the same Zoho CRM form as EnquiryForm. */
export default function BlogLeadForm({ postTitle }: { postTitle: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const submitted = useRef(false);

  const hidden = {
    xnQsjsdp: ZOHO_XNQSJSDP,
    xmIwtLD: ZOHO_XMIWTLD,
    actionType: "TGVhZHM=",
    returnURL: "null",
    zc_gad: "",
    "Lead Source": "Anthem Website",
    "Lead Status": "Not Contacted",
    LEADCF1: "Anthem",
    "Lead Owner": "nikita@theanthem.in",
    Description: `Enquiry from blog post: ${postTitle}`,
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <iframe
        title="zoho-blog-target"
        name="zoho_blog_target"
        className="hidden"
        aria-hidden
        onLoad={() => {
          if (submitted.current) setStatus("done");
        }}
      />
      <p className="font-display text-lg font-semibold leading-snug">Talk to the Anthem team</p>
      <p className="mt-1.5 font-body text-sm leading-relaxed text-muted">
        Tell us about your next event or brand experience. We will get back to you.
      </p>
      {status === "done" ? (
        <p role="status" className="mt-4 font-body text-sm font-medium text-accent">
          Thank you. Our team will contact you soon.
        </p>
      ) : (
        <form
          action={ZOHO_ACTION}
          method="POST"
          target="zoho_blog_target"
          acceptCharset="UTF-8"
          onSubmit={() => {
            submitted.current = true;
            setStatus("sending");
          }}
          className="mt-4 space-y-3"
        >
          {Object.entries(hidden).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}
          <input type="text" name="aG9uZXlwb3Q" defaultValue="" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {FIELDS.map(({ label, ...field }) => (
            <label key={field.name} className="block font-body text-xs font-medium text-muted">
              {label}
              <input
                {...field}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-base text-foreground outline-none transition-colors focus:border-accent xl:text-sm"
              />
            </label>
          ))}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-accent px-5 py-3 font-body text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Get in touch"}
          </button>
        </form>
      )}
    </div>
  );
}
