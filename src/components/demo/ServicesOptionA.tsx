"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import { HOMEPAGE_SERVICES } from "@/data/homepage-services";

export default function ServicesOptionA() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mb-16">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Option A — Indexed Rows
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
          {HOMEPAGE_SERVICES.map((service, i) => (
            <Reveal key={service.name} delay={i * 0.04}>
              <article
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative grid items-center gap-4 py-6 sm:grid-cols-12 sm:gap-6 sm:py-8"
              >
                {/* accent slide line */}
                <div
                  className="absolute bottom-0 left-0 h-px bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ width: hovered === i ? "100%" : 0 }}
                />

                {/* index */}
                <span className="font-display text-sm font-bold tabular-nums text-accent sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* vertical tag */}
                <span className="hidden font-body text-xs uppercase tracking-[0.14em] text-muted-2 sm:col-span-2 sm:block">
                  {service.vertical}
                </span>

                {/* name */}
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:col-span-3 sm:text-2xl">
                  {service.name}
                </h3>

                {/* description */}
                <p className="font-body text-sm leading-relaxed text-muted sm:col-span-6">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
