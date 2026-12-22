"use client";

import Reveal from "./Reveal";
import type { PillarApproach } from "@/data/service-pillars";

export default function PillarApproach({ approach }: { approach: PillarApproach }) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-label="Our Approach">
      <div className="container-x">
        <Reveal>
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Our Approach
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {approach.heading}{" "}
              <span className="text-gradient">{approach.headingHighlight}</span>
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed text-white/75 sm:text-lg">
              {approach.lead}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {approach.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/[0.12] bg-white/[0.05] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-colors duration-300 hover:border-accent/50 hover:bg-white/[0.08]">
                <span className="mb-4 block font-display text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                  {point.title}
                </h3>
                <p
                  className="mt-3 font-body text-sm leading-relaxed text-white/75 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent/80"
                  dangerouslySetInnerHTML={{ __html: point.desc }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
