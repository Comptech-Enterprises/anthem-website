"use client";

import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { fieldClass } from "./ContactForm";

const field = `${fieldClass} py-3.5`;
const labelClass = "font-body text-[13px] text-white/60 lg:text-sm";

function Field({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-2">
      <span className={labelClass}>
        {label} {input.required && <span className="text-red-500">*</span>}
      </span>
      <input {...input} className={field} />
    </label>
  );
}

/** Vendor registration form. Saves to Google Sheets through /api/vendors. */
export default function VendorForm() {
  const [submitted, setSubmitted] = useState<[string, string][] | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  // The confirmation is shorter than the form, so bring it into view.
  useEffect(() => {
    if (submitted) doneRef.current?.scrollIntoView({ block: "center" });
  }, [submitted]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const summary: [string, string][] = [
      ["Business", value("business")],
      ["Contact person", value("name")],
      ["Email", value("email")],
      ["Phone", value("phone")],
      ["Based in", value("city")],
      ["Website or profile", value("website")],
      ["Work and services", value("services")],
    ];

    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await res.json().catch(() => null);
      if (res.ok && result?.ok) setSubmitted(summary);
      else setError(result?.error ?? "We could not save your details.");
    } catch {
      setError("We could not reach the server. Check your connection.");
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div ref={doneRef} role="status" style={{ animation: "reveal-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both" }}>
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent">
            ✓
          </div>
          <h2 className="font-display text-2xl font-semibold">Registration complete</h2>
          <p className="max-w-sm font-body text-muted">
            Thanks for registering. Our team will review your details and contact you when a project needs what you do.
          </p>
        </div>
        <dl className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08] font-body text-sm">
          {submitted.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
              <dt className="text-white/60">{label}</dt>
              <dd className="min-w-0 whitespace-pre-line break-words text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mx-auto mt-6 block font-body text-sm text-accent underline-offset-4 hover:underline"
        >
          Register another vendor
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {/* Hidden from people; bots that fill it in are ignored by the server. */}
      <input type="text" name="hp_check" defaultValue="" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required maxLength={80} autoComplete="name" placeholder="Full name" />
        <Field label="Business name" name="business" required maxLength={200} autoComplete="organization" placeholder="Company or studio name" />
        <Field label="Email" name="email" type="email" required maxLength={100} autoComplete="email" placeholder="your@email.com" />
        <Field label="Phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+91 ..." />
        <Field label="City" name="city" required maxLength={100} autoComplete="address-level2" placeholder="Where you are based" />
        <Field label="Website or Instagram" name="website" required maxLength={200} placeholder="Link to your work" />
      </div>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>
          Your work and services <span className="text-red-500">*</span>
        </span>
        <textarea
          name="services"
          rows={6}
          required
          maxLength={2000}
          placeholder="Tell us what services you offer, your past work and the cities you cover..."
          className={field}
        />
      </label>

      <button
        type="submit"
        disabled={sending}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 font-display text-[13px] font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-[0_0_30px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-60 lg:text-sm"
      >
        {sending ? (
          "Sending..."
        ) : (
          <>
            Submit Your Profile
            <span aria-hidden="true" className="text-lg">
              &rarr;
            </span>
          </>
        )}
      </button>
      {error && (
        <p role="alert" className="text-center font-body text-sm text-red-400">
          {error} Your details are still here, so you can try again.
        </p>
      )}
    </form>
  );
}
