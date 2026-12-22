"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import { HOMEPAGE_SERVICES } from "@/data/homepage-services";

export default function ServicesOptionD() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mb-16">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Option D — Numbered Accordion
            </p>
          </Reveal>
          <Reveal delay={0.04}>
            <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Our <span className="text-gradient">Services</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-muted">
              Anthem is an experiential marketing agency in India delivering
              brand activations, live events, retail experiences, creator
              marketing and owned cultural IPs across 30+ cities.
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-border">
          {HOMEPAGE_SERVICES.map((service, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={service.name} delay={i * 0.03}>
                <article className="group">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-7"
                    aria-expanded={isOpen}
                  >
                    {/* index */}
                    <span
                      className={`font-display text-sm font-bold tabular-nums transition-colors duration-300 ${
                        isOpen ? "text-accent" : "text-muted-2"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* name */}
                    <h3
                      className={`flex-1 font-display text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl lg:text-3xl ${
                        isOpen
                          ? "text-accent"
                          : "text-foreground group-hover:text-accent"
                      }`}
                    >
                      {service.name}
                    </h3>

                    {/* vertical tag */}
                    <span className="hidden font-body text-xs uppercase tracking-[0.14em] text-muted-2 sm:block">
                      {service.vertical}
                    </span>

                    {/* toggle icon */}
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-all duration-300 ${
                        isOpen
                          ? "border-accent bg-accent text-black"
                          : "border-border text-muted-2 group-hover:border-accent group-hover:text-accent"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        <path
                          d="M7 0v14M0 7h14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </span>
                  </button>

                  {/* description panel */}
                  <div
                    className="grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-10 font-body text-sm leading-relaxed text-muted sm:max-w-2xl sm:pl-14 sm:text-base">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
