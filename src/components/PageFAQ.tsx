"use client";

import { useState } from "react";
import Reveal from "./Reveal";

interface FAQItem {
  q: string;
  a: string;
}

export default function PageFAQ({
  faqs,
  compact = false,
}: {
  faqs: FAQItem[];
  /** Smaller type and spacing below lg (used on the contact page). */
  compact?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);

  if (!faqs.length) return null;

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className={`relative border-t border-border ${compact ? "py-16 lg:py-36" : "py-28 sm:py-36"}`}>
      <div className="container-x">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-hand text-lg text-accent">
            <span className="h-px w-10 bg-accent" />
            FAQs
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className={`max-w-3xl font-display font-bold ${compact ? "mb-8 text-2xl sm:text-3xl lg:mb-16 lg:text-5xl" : "mb-16 text-3xl sm:text-5xl"}`}>
            Frequently Asked{" "}
            <span className="text-gradient">Questions</span>
          </h2>
        </Reveal>

        <div className="mx-auto max-w-3xl divide-y divide-border">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.03}>
                <div className="group">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={`flex w-full items-center justify-between gap-4 text-left transition-colors hover:text-accent ${compact ? "py-4 lg:py-6" : "py-6"}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                  >
                    <span className={`font-display font-semibold ${compact ? "text-[13px] lg:text-xl" : "text-lg sm:text-xl"}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-sm transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-accent text-white border-accent" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    inert={!isOpen}
                    className="grid transition-all duration-300 ease-in-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`leading-relaxed text-muted ${compact ? "pb-4 text-[13px] lg:pb-6 lg:text-base" : "pb-6"} [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent/80`}
                        dangerouslySetInnerHTML={{ __html: faq.a }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
