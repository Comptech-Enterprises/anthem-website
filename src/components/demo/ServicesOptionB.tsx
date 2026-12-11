"use client";

import Reveal from "../Reveal";
import { HOMEPAGE_SERVICES } from "@/data/homepage-services";

const SIZES: ("large" | "small")[] = [
  "large", "small", "small",
  "small", "large", "small",
  "small", "small", "large",
];

export default function ServicesOptionB() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mb-16">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Option B — Bento Grid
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOMEPAGE_SERVICES.map((service, i) => {
            const isLarge = SIZES[i] === "large";
            return (
              <Reveal key={service.name} delay={i * 0.04}>
                <article
                  className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/[0.04] hover:shadow-[0_24px_64px_-24px_var(--accent-glow)] sm:p-8 ${
                    isLarge ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                  }`}
                >
                  {/* glow orb */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  {/* vertical chip */}
                  <span className="mb-4 inline-block rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 font-body text-[11px] uppercase tracking-[0.12em] text-accent">
                    {service.vertical}
                  </span>

                  {/* ghost index */}
                  <span className="absolute right-6 top-6 font-display text-5xl font-black leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-accent/[0.08] sm:right-8 sm:top-8 sm:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* name */}
                  <h3
                    className={`font-display font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent ${
                      isLarge ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                    }`}
                  >
                    {service.name}
                  </h3>

                  {/* description */}
                  <p
                    className={`mt-3 font-body text-sm leading-relaxed text-muted ${
                      isLarge ? "sm:text-base" : ""
                    }`}
                  >
                    {service.description}
                  </p>

                  {/* bottom accent line */}
                  <div className="mt-6 h-px w-0 bg-gradient-to-r from-accent to-accent-deep transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
