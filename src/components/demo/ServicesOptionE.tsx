"use client";

import { useRef } from "react";
import Reveal from "../Reveal";
import { HOMEPAGE_SERVICES } from "@/data/homepage-services";

export default function ServicesOptionE() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({
      left: dir === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                Option E — Horizontal Scroll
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

          {/* nav arrows */}
          <Reveal delay={0.12}>
            <div className="flex gap-2">
              <button
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-2 transition-all duration-200 hover:border-accent hover:text-accent"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M10 3L5 8l5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-2 transition-all duration-200 hover:border-accent hover:text-accent"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M6 3l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* scroll track — full bleed */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 sm:gap-5 sm:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
        style={{ scrollbarWidth: "none" }}
      >
        {HOMEPAGE_SERVICES.map((service, i) => (
          <article
            key={service.name}
            className="group relative flex w-[80vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-500 hover:border-accent/40 hover:bg-white/[0.04] hover:shadow-[0_24px_64px_-24px_var(--accent-glow)] sm:w-[380px] sm:p-8"
          >
            {/* ghost index */}
            <span className="absolute right-6 top-5 font-display text-6xl font-black leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-accent/[0.08] sm:text-7xl">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div>
              {/* vertical chip */}
              <span className="mb-4 inline-block rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 font-body text-[11px] uppercase tracking-[0.12em] text-accent">
                {service.vertical}
              </span>

              {/* name */}
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                {service.name}
              </h3>

              {/* description */}
              <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>

            {/* bottom accent line */}
            <div className="mt-6 h-px w-0 bg-gradient-to-r from-accent to-accent-deep transition-all duration-500 group-hover:w-full" />
          </article>
        ))}
      </div>
    </section>
  );
}
