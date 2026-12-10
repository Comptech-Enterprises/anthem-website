"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { SERVICE_PILLARS } from "@/data/service-pillars";

export type ServiceVertical = {
  index: string;
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
  href: string;
  img: string;
  imgName: string;
  imgAlt: string;
};

const R2 = "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads";

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    index: "01",
    title: "Events & Activations",
    tagline: "Live Experiences · 30+ Cities",
    summary:
      "Large-scale brand activations, live festivals, executive summits and multi-city roadshows delivered end-to-end from creative strategy to on-ground production.",
    highlights: [
      "Brand Activations",
      "Live Events & Festivals",
      "Corporate Summits",
      "Roadshows & Installations",
    ],
    href: "/events-and-activations",
    img: `${R2}/what-we-do-events.webp`,
    imgName:
      "Events & Activations — Live Events, Corporate Summits & Brand Activations by Anthem",
    imgAlt: "Live events, festivals, and brand activations produced by Anthem",
  },
  {
    index: "02",
    title: "Retail",
    tagline: "Spatial Design · Nationwide Rollouts",
    summary:
      "Retail environments built to make shoppers stop, walk in and buy—covering flagship store launches, pop-ups, in-store branding, POSM and audited rollouts.",
    highlights: [
      "Flagship Store Launches",
      "Pop-Ups & Kiosks",
      "In-Store Branding & POSM",
      "Multi-Store Rollouts",
    ],
    href: "/retail",
    img: `${R2}/projects-ARKS-1.webp`,
    imgName:
      "Retail Experiences — Store Design, Pop-Ups & Multi-Store Rollouts by Anthem",
    imgAlt: "Flagship retail store launch and spatial brand experience by Anthem",
  },
  {
    index: "03",
    title: "Amplify",
    tagline: "Creators · Culture · Content",
    summary:
      "Our digital, creator and production vertical turning brands into culture through product seeding, influencer campaigns, paid media, meme studios and brand films.",
    highlights: [
      "Creators & Seeding",
      "Paid Media & Digital",
      "Memes & Culture",
      "Brand Film Production",
    ],
    href: "/amplify",
    img: `${R2}/what-we-do-digital.webp`,
    imgName:
      "Anthem Amplify — Creators, Seeding, Media & Brand Production by Anthem",
    imgAlt:
      "Digital campaigns, creator collaborations, and content production by Anthem",
  },
  {
    index: "04",
    title: "Owned IPs",
    tagline: "Proprietary Platforms · 1.5L+ Attendees",
    summary:
      "Cultural and lifestyle platforms conceptualized, scaled and operated under our own roof—including Food Talk India and Explorers Club across multiple cities.",
    highlights: [
      "Food Talk India",
      "Explorers Club",
      "Community Platforms",
      "Brand Partnerships",
    ],
    href: "/our-work#owned-ips",
    img: `${R2}/what-we-do-owned-ip.webp`,
    imgName: "Owned IPs — Cultural & Lifestyle Platforms by Anthem",
    imgAlt: "Owned IPs and cultural lifestyle festivals curated by Anthem",
  },
];

type DesignId = "detailed" | "bento" | "editorial" | "cinematic";

const DESIGN_TABS: { id: DesignId; num: string; label: string }[] = [
  { id: "detailed", num: "01", label: "Detailed List" },
  { id: "bento", num: "02", label: "Bento Glass" },
  { id: "editorial", num: "03", label: "Editorial Split" },
  { id: "cinematic", num: "04", label: "Cinematic Strip" },
];

function BentoGlassGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SERVICE_VERTICALS.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-surface/80 backdrop-blur-xl transition-all duration-300 hover:border-accent/60 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={s.img}
              alt={s.imgAlt}
              title={s.imgName}
              width={1600}
              height={900}
              priority={i < 2}
              sizes="(max-width: 768px) 92vw, 600px"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-black/35 to-black/10" />

            <div className="absolute inset-x-6 top-5 flex items-center justify-between gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 font-display text-xs font-semibold text-accent backdrop-blur-md">
                {s.index}
              </span>
              <span className="rounded-full border border-white/15 bg-black/60 px-3.5 py-1 font-body text-[11px] tracking-wide text-white/80 backdrop-blur-md">
                {s.tagline}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col px-6 pb-7 pt-3 sm:px-8 sm:pb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-white sm:text-3xl">
              {s.title}
            </h2>

            <p className="mt-3 font-body text-sm leading-relaxed text-muted sm:text-[15px]">
              {s.summary}
            </p>

            <ul
              aria-label={`${s.title} key capabilities`}
              className="mt-5 flex flex-wrap gap-2"
            >
              {s.highlights.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-body text-xs text-white/75 transition-colors group-hover:border-accent/30"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-5 font-body text-sm font-medium text-accent">
              <span>Explore {s.title}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              >
                &rarr;
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function EditorialSplitList() {
  return (
    <div className="space-y-6">
      {SERVICE_VERTICALS.map((s, i) => {
        const reverseOnDesktop = i % 2 === 1;
        return (
          <Link
            key={s.href}
            href={s.href}
            className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-accent/55 hover:bg-white/[0.05] hover:shadow-[0_28px_80px_-36px_var(--accent-glow)]"
          >
            <div className="grid lg:grid-cols-12 lg:items-stretch">
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden lg:col-span-5 lg:aspect-auto lg:min-h-[300px] ${
                  reverseOnDesktop ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={s.img}
                  alt={s.imgAlt}
                  title={s.imgName}
                  width={1600}
                  height={1000}
                  priority={i < 2}
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent lg:bg-black/20" />
              </div>

              <div
                className={`flex flex-col justify-center p-6 sm:p-9 lg:col-span-7 lg:p-12 ${
                  reverseOnDesktop ? "lg:order-1" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-sm font-bold text-accent">
                    {s.index}
                  </span>
                  <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
                  <span className="font-body text-xs uppercase tracking-[0.14em] text-muted-2">
                    {s.tagline}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  {s.title}
                </h2>

                <p className="mt-3.5 max-w-2xl font-body text-sm leading-relaxed text-muted sm:text-base">
                  {s.summary}
                </p>

                <ul
                  aria-label={`${s.title} key capabilities`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {s.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-background/70 px-3.5 py-1 font-body text-xs text-white/80"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 font-display text-xs font-semibold tracking-wide text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                    Explore {s.title}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function CinematicStripGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_VERTICALS.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          className="group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl border border-white/15 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-[0_28px_80px_-28px_var(--accent-glow)] lg:min-h-[520px]"
        >
          <Image
            src={s.img}
            alt={s.imgAlt}
            title={s.imgName}
            width={1200}
            height={1600}
            priority={i < 2}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/25 transition-opacity duration-300 group-hover:via-black/75" />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 font-display text-xs font-bold text-accent backdrop-blur-md">
              {s.index}
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-sm text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
              &nearr;
            </span>
          </div>

          <div className="relative z-10 mt-auto pt-12">
            <p className="font-body text-[11px] uppercase tracking-[0.14em] text-accent">
              {s.tagline}
            </p>

            <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-white">
              {s.title}
            </h2>

            <p className="mt-2.5 font-body text-sm leading-relaxed text-white/75">
              {s.summary}
            </p>

            <ul
              aria-label={`${s.title} key capabilities`}
              className="mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-4"
            >
              {s.highlights.slice(0, 3).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-white/10 px-2.5 py-1 font-body text-[11px] text-white/85 backdrop-blur-sm"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      ))}
    </div>
  );
}

function DetailedList() {
  return (
    <div className="space-y-8">
      {SERVICE_VERTICALS.map((s, i) => {
        const pillar = Object.values(SERVICE_PILLARS).find(
          (p) => `/${p.slug}` === s.href,
        );
        const items: { title: string; desc?: string }[] =
          pillar?.items ?? s.highlights.map((title) => ({ title }));

        return (
          <article
            key={s.href}
            className="grid overflow-clip rounded-3xl border border-white/[0.12] bg-surface/80 lg:grid-cols-12"
          >
            <Link
              href={s.href}
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-4 lg:h-[460px] lg:self-start"
            >
              <Image
                src={s.img}
                alt={s.imgAlt}
                title={s.imgName}
                width={1200}
                height={1600}
                priority={i === 0}
                sizes="(max-width: 1024px) 92vw, 400px"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
              <div className="relative z-10">
                <p className="font-body text-[11px] uppercase tracking-[0.14em] text-accent">
                  {s.tagline}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {s.title}
                </h2>
                <span className="mt-4 inline-block font-body text-sm font-medium text-accent">
                  Explore {s.title} &rarr;
                </span>
              </div>
            </Link>

            <ul
              aria-label={`${s.title} services`}
              className="grid content-start gap-x-8 gap-y-6 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-8"
            >
              {items.map((item) => (
                <li key={item.title} className="border-l-2 border-accent/50 pl-4">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  {item.desc && (
                    <p className="mt-1.5 font-body text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

export default function ServicesOverview() {
  const [design, setDesign] = useState<DesignId>("detailed");

  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[480px] w-[680px] -translate-x-1/2 rounded-full opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />

      <div className="container-x relative">
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="mb-3 flex items-center gap-3 font-hand text-lg text-accent">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                Our Services
              </p>
            </Reveal>

            <Reveal delay={0.04}>
              <h1
                id="services-heading"
                className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                What We <span className="text-gradient">Do</span>
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-muted sm:text-lg">
                Four connected verticals covering live experiences, spatial
                retail, creator-led digital campaigns and proprietary cultural
                IPs.
              </p>
            </Reveal>
          </div>

          {/* Design Switcher Tabs */}
          <Reveal delay={0.1}>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <span className="font-body text-[11px] uppercase tracking-[0.16em] text-muted-2">
                Switch Layout Design
              </span>
              <div
                role="tablist"
                aria-label="Service card layout designs"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-surface-2/90 p-1.5 backdrop-blur-xl"
              >
                {DESIGN_TABS.map((tab) => {
                  const active = design === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={active}
                      aria-controls={`panel-${tab.id}`}
                      onClick={() => setDesign(tab.id)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 font-body text-xs font-medium transition-all duration-200 sm:px-4 sm:text-sm ${
                        active
                          ? "bg-accent text-black font-semibold shadow-[0_2px_16px_var(--accent-glow)]"
                          : "text-muted hover:bg-white/[0.06] hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`mr-1.5 font-display text-[11px] ${
                          active ? "text-black/75" : "text-accent"
                        }`}
                      >
                        {tab.num}
                      </span>
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <div
          role="tabpanel"
          id={`panel-${design}`}
          aria-labelledby={`tab-${design}`}
        >
          {design === "detailed" && <DetailedList />}
          {design === "bento" && <BentoGlassGrid />}
          {design === "editorial" && <EditorialSplitList />}
          {design === "cinematic" && <CinematicStripGrid />}
        </div>
      </div>
    </section>
  );
}
