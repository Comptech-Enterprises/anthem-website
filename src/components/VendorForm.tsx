"use client";

import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { fieldClass } from "./ContactForm";

const services = [
  "Fabrication & stage",
  "Sound & lighting",
  "LED & AV",
  "Decor & florals",
  "Catering & bar",
  "Printing & branding",
  "Photo & video",
  "Artists & talent",
  "Staffing & hospitality",
  "Transport & logistics",
  "Venue",
  "Other",
];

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

/**
 * Demo of the vendor registration form. Nothing is sent or stored: submitting
 * only shows the entered details back. Connect it to storage before going live.
 */
export default function VendorForm() {
  const [submitted, setSubmitted] = useState<[string, string][] | null>(null);
  const [serviceError, setServiceError] = useState(false);
  const servicesRef = useRef<HTMLFieldSetElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // The confirmation is shorter than the form, so bring it into view.
  useEffect(() => {
    if (submitted) doneRef.current?.scrollIntoView({ block: "center" });
  }, [submitted]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const chosen = data.getAll("services").map(String);
    if (chosen.length === 0) {
      setServiceError(true);
      servicesRef.current?.querySelector("input")?.focus();
      return;
    }
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const summary: [string, string][] = [
      ["Business", value("business")],
      ["Contact person", value("name")],
      ["Email", value("email")],
      ["Phone", value("phone")],
      ["Based in", value("city")],
      ["Website or profile", value("website")],
      ["Services", chosen.join(", ")],
      ["About", value("about")],
    ];
    setSubmitted(summary.filter(([, v]) => v));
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
            This is a demo, so these details were not saved or sent to our team.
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
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required maxLength={80} autoComplete="name" placeholder="Full name" />
        <Field label="Business name" name="business" required maxLength={200} autoComplete="organization" placeholder="Company or studio name" />
        <Field label="Email" name="email" type="email" required maxLength={100} autoComplete="email" placeholder="your@email.com" />
        <Field label="Phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+91 ..." />
        <Field label="City" name="city" required maxLength={100} autoComplete="address-level2" placeholder="Where you are based" />
        <Field label="Website or Instagram" name="website" maxLength={200} placeholder="Link to your work" />
      </div>

      <fieldset
        ref={servicesRef}
        aria-describedby={serviceError ? "services-error" : undefined}
        onChange={() => setServiceError(false)}
      >
        <legend className={labelClass}>
          Services you offer <span className="text-red-500">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {services.map((service) => (
            <label key={service} className="cursor-pointer">
              <input type="checkbox" name="services" value={service} className="peer sr-only" />
              <span className="block rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-2.5 font-body text-[13px] text-white/80 transition-colors hover:border-accent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-black lg:text-sm">
                {service}
              </span>
            </label>
          ))}
        </div>
        {serviceError && (
          <p id="services-error" role="alert" className="mt-3 font-body text-sm text-red-400">
            Choose at least one service.
          </p>
        )}
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>About your work</span>
        <textarea
          name="about"
          rows={4}
          maxLength={2000}
          placeholder="Past projects, team size, cities you cover..."
          className={field}
        />
      </label>

      <button
        type="submit"
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 font-display text-[13px] font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-[0_0_30px_var(--accent-glow)] lg:text-sm"
      >
        Register as Vendor
        <span aria-hidden="true" className="text-lg">
          &rarr;
        </span>
      </button>
      <p className="text-center font-body text-xs text-white/60">
        Demo form. Details entered here are not saved yet.
      </p>
    </form>
  );
}
