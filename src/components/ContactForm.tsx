"use client";

import { useRef, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const ZOHO_ACTION = "https://crm.zoho.in/crm/WebToLeadForm";
const ZOHO_XNQSJSDP =
  "d9ddfb2c95414f25515752ab245967c6c0ca43ca6bca131757c50bbc13d7b9a7";
const ZOHO_XMIWTLD =
  "482c44dfdb88df2d950b50a0ccc1c0f528c6789209fc73ec2e7ea85e8936234f08487edb3aaa4737b303b060f8874d34";

export const fieldClass =
  "w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 font-body text-foreground placeholder:text-white/40 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

/** The enquiry form on the contact page and beside blog posts. Submits to Zoho CRM. */
export default function ContactForm({
  leadSource,
  compact = false,
}: {
  leadSource: string;
  /** Tighter spacing for narrow columns. */
  compact?: boolean;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const submittedRef = useRef(false);

  function handleSubmit() {
    submittedRef.current = true;
    setStatus("submitting");
  }

  function handleIframeLoad() {
    if (!submittedRef.current) return;
    submittedRef.current = false;
    setStatus("success");
  }

  const field = `${fieldClass} ${compact ? "py-2.5" : "py-3.5"}`;

  return (
    <>
      <iframe
        title="zoho-target"
        name="zoho_target_contact"
        onLoad={handleIframeLoad}
        className="hidden"
        aria-hidden
      />

      {status === "success" ? (
        <div
          className="flex flex-col items-center justify-center gap-4 py-16 text-center"
          style={{
            animation:
              "reveal-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
          }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent">
            ✓
          </div>
          <h3 className="font-display text-2xl font-semibold">
            Message received
          </h3>
          <p className="max-w-sm font-body text-muted">
            Thanks for reaching out. Our team will review your message
            and get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-2 font-body text-sm text-accent underline-offset-4 hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          id="enquiry-form"
          action={ZOHO_ACTION}
          method="POST"
          target="zoho_target_contact"
          acceptCharset="UTF-8"
          onSubmit={handleSubmit}
          className={`grid ${compact ? "gap-4" : "gap-5"}`}
        >
          <input type="hidden" name="xnQsjsdp" value={ZOHO_XNQSJSDP} />
          <input type="hidden" name="xmIwtLD" value={ZOHO_XMIWTLD} />
          <input type="hidden" name="actionType" value="TGVhZHM=" />
          <input type="hidden" name="returnURL" value="https://theanthem.in/thank-you" />
          <input type="hidden" name="zc_gad" value="" />
          <input
            type="hidden"
            name="Lead Source"
            value={leadSource}
          />
          <input
            type="hidden"
            name="Lead Status"
            value="Not Contacted"
          />
          <input type="hidden" name="LEADCF1" value="Anthem" />
          <input
            type="hidden"
            name="Lead Owner"
            value="nikita@theanthem.in"
          />
          <input
            type="text"
            name="aG9uZXlwb3Q"
            defaultValue=""
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />

          <label className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
            <span className="font-body text-[13px] text-white/60 lg:text-sm">
              Name <span className="text-red-500">*</span>
            </span>
            <input
              name="Last Name"
              required
              maxLength={80}
              placeholder="Your name"
              className={field}
            />
          </label>

          <label className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
            <span className="font-body text-[13px] text-white/60 lg:text-sm">
              Email <span className="text-red-500">*</span>
            </span>
            <input
              name="Email"
              type="email"
              required
              maxLength={100}
              placeholder="your@email.com"
              className={field}
            />
          </label>

          <div className={compact ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-1" : "grid gap-5 sm:grid-cols-2"}>
            <label className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
              <span className="font-body text-[13px] text-white/60 lg:text-sm">
                Company
              </span>
              <input
                name="Company"
                maxLength={200}
                placeholder="Company name"
                className={field}
              />
            </label>

            <label className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
              <span className="font-body text-[13px] text-white/60 lg:text-sm">
                Phone <span className="text-red-500">*</span>
              </span>
              <input
                name="Mobile"
                type="tel"
                required
                maxLength={30}
                placeholder="+91 ..."
                className={field}
              />
            </label>
          </div>

          <label className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
            <span className="font-body text-[13px] text-white/60 lg:text-sm">
              How can we help? <span className="text-red-500">*</span>
            </span>
            <textarea
              name="Description"
              rows={compact ? 3 : 5}
              required
              placeholder="Tell us about your project or event..."
              className={field}
            />
          </label>

          <button
            type="submit"
            disabled={status === "submitting"}
            className={`flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 ${compact ? "py-3" : "mt-2 py-4"} font-display text-[13px] font-semibold text-white transition-all lg:text-sm hover:bg-accent/90 hover:shadow-[0_0_30px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {status === "submitting" ? (
              "Sending..."
            ) : (
              <>
                Send Message
                <span aria-hidden="true" className="text-lg">
                  &rarr;
                </span>
              </>
            )}
          </button>
        </form>
      )}
    </>
  );
}
