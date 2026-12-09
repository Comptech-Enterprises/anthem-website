"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { cards } from "./WhatWeDo";
import { getCase } from "@/data/cases";
import type { ServicePillar } from "@/data/service-pillars";

function ExpandableDesc({ desc, isOpen }: { desc: string; isOpen: boolean }) {
  return (
    <div
      className="grid transition-all duration-350 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
      style={{
        gridTemplateRows: isOpen ? "1fr" : "0fr",
        opacity: isOpen ? 1 : 0,
      }}
      aria-hidden={!isOpen}
    >
      <div className="overflow-hidden">
        <p
          className="mt-4 border-t border-white/[0.08] pt-4 font-body text-sm leading-relaxed text-white/75 transition-transform duration-350 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
          style={{ transform: isOpen ? "translateX(0)" : "translateX(-20px)" }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

function CapabilityGrid({ items }: { items: ServicePillar["items"] }) {
  const [closed, setClosed] = useState<Record<number, boolean>>({});

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const isOpen = !closed[i];
        return (
          <Reveal key={item.title} delay={i * 0.04}>
            <button
              type="button"
              onClick={() => setClosed((c) => ({ ...c, [i]: isOpen }))}
              aria-expanded={isOpen}
              className={`group h-full w-full cursor-pointer rounded-2xl border text-left transition-all duration-300 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ${
                isOpen
                  ? "border-accent/50 bg-white/[0.08]"
                  : "border-white/[0.12] bg-white/[0.05] hover:border-accent/30 hover:bg-white/[0.07]"
              }`}
            >
              <div className="p-7">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="font-display text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1.5 font-body text-xs transition-colors duration-300 ${
                      isOpen
                        ? "border-accent/50 text-accent"
                        : "border-white/[0.15] text-white/60 group-hover:border-accent/30 group-hover:text-accent"
                    }`}
                  >
                    {isOpen ? "Close" : "Click to read"}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>

                <ExpandableDesc desc={item.desc} isOpen={isOpen} />
              </div>
            </button>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function ServicePillarPage({ pillar }: { pillar: ServicePillar }) {
  const linkedCases = pillar.caseSlugs
    .map((slug) => getCase(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
      <div className="container-x space-y-24">
        {/* 1. Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10">
          <div className="flex flex-col lg:min-h-[540px] lg:flex-row-reverse">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:w-1/2">
              <Image
                src={pillar.heroImage}
                alt={pillar.heroAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-5 py-8 text-center sm:p-10 lg:w-1/2 lg:p-14 lg:text-left">
              <p className="mb-4 flex items-center justify-center gap-3 font-hand text-lg text-accent lg:justify-start">
                <span className="hidden h-px w-10 bg-accent lg:block" aria-hidden="true" />
                {pillar.eyebrow}
              </p>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {pillar.titlePrefix}{" "}
                <span className="text-gradient">{pillar.titleHighlight}</span>
              </h1>

              <p className="mt-5 font-body text-base leading-relaxed text-white/85 sm:text-lg">
                {pillar.intro}
              </p>

              <div className="mt-7">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Capabilities — Frosted Glass Grid */}
        <section aria-label={`${pillar.eyebrow} Capabilities`}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-0 z-0">
              <Image
                src={pillar.secondaryImage}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="scale-110 object-cover opacity-25 blur-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/85" />
            </div>

            <div className="relative z-10">
              <Reveal>
                <div className="mb-12 max-w-2xl">
                  <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
                    <span className="h-px w-10 bg-accent" aria-hidden="true" />
                    What We Do
                  </p>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    Our <span className="text-gradient">{pillar.eyebrow}</span> Capabilities
                  </h2>
                </div>
              </Reveal>

              <CapabilityGrid items={pillar.items} />
            </div>
          </div>
        </section>

        {/* 3. Explore Other Verticals */}
        <section className="border-t border-white/[0.08] pt-12 pb-2">
          <p className="mb-5 font-hand text-sm tracking-wide text-white/40">
            Also explore
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {cards
              .filter(
                (card) =>
                  card.href === "/our-work#owned-ips" ||
                  pillar.otherPillars.some((op) => op.href === card.href),
              )
              .map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group relative block overflow-hidden rounded-2xl border border-accent/50 transition-all duration-300 hover:border-accent hover:shadow-[0_8px_32px_-8px_var(--accent-glow)]"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      title={card.name}
                      fill
                      sizes="(max-width: 640px) 90vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
                    <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                    {"desc" in card && (
                      <p className="max-w-xs font-body text-sm leading-relaxed text-white/70">
                        {card.desc}
                      </p>
                    )}
                  </div>
                  <span className="absolute bottom-4 right-5 flex items-center gap-2 font-body text-sm font-medium text-white transition-colors duration-300 group-hover:text-accent">
                    Click to read
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </Link>
              ))}
          </div>
        </section>

        {/* 4. Selected Work */}
        {linkedCases.length > 0 && (
          <section className="border-t border-border pt-16" aria-label="Selected Work">
            <Reveal>
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
                    <span className="h-px w-10 bg-accent" aria-hidden="true" />
                    Selected Work
                  </p>
                  <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                    Ideas We&apos;ve <span className="text-gradient">Brought to Life</span>
                  </h2>
                </div>
                <Link
                  href="/our-work"
                  className="font-body text-sm font-medium text-accent hover:underline"
                >
                  Explore all work →
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {linkedCases.map((c, i) => (
                <Reveal key={c.slug} delay={i * 0.06}>
                  <Link
                    href={`/services/${c.slug}`}
                    className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)]"
                  >
                    {c.media[0] && (
                      <div className="pointer-events-none absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30">
                        <Image
                          src={c.media[0]}
                          alt={c.mediaMeta?.[0]?.alt ?? `${c.title} — ${c.company}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${c.bgPosition || "object-center"}`}
                        />
                      </div>
                    )}

                    <span className="relative z-10 self-end rounded-full border border-border/70 bg-background/70 px-3 py-1 font-body text-[10px] uppercase tracking-[0.14em] text-muted-2 group-hover:border-accent/50 group-hover:text-accent">
                      {c.tags[0]}
                    </span>

                    <div className="relative z-10 mt-6 flex flex-1 flex-col">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {c.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-muted">
                        {c.summary}
                      </p>
                      <span className="mt-auto flex items-center gap-2 border-t border-border/50 pt-6 font-body text-sm font-medium text-accent">
                        View case study
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
