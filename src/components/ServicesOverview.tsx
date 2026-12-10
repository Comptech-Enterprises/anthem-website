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

type DesignId = "bento" | "editorial" | "explorer";

const DESIGN_TABS: { id: DesignId; num: string; label: string }[] = [
  { id: "bento", num: "01", label: "Bento Glass" },
  { id: "editorial", num: "02", label: "Editorial Split" },
  { id: "explorer", num: "03", label: "Explorer" },
];

function getServices(
  vertical: ServiceVertical,
): { title: string; desc?: string }[] {
  const pillar = Object.values(SERVICE_PILLARS).find(
    (p) => `/${p.slug}` === vertical.href,
  );
  return pillar?.items ?? vertical.highlights.map((title) => ({ title }));
}

function ServiceList({
  vertical,
  className,
}: {
  vertical: ServiceVertical;
  className: string;
}) {
  const items = getServices(vertical);

  return (
    <ul aria-label={`${vertical.title} services`} className={className}>
      {items.map((item) => (
        <li key={item.title} className="border-b border-white/10">
          {item.desc ? (
            <details name={vertical.href} className="group/item">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2.5 font-body text-sm text-white/85 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                {item.title}
                <span
                  aria-hidden="true"
                  className="text-lg leading-none text-accent transition-transform group-open/item:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-3 font-body text-[13px] leading-relaxed text-muted">
                {item.desc}
              </p>
            </details>
          ) : (
            <span className="block py-2.5 font-body text-sm text-white/85">
              {item.title}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function BentoGlassGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SERVICE_VERTICALS.map((s, i) => (
        <div
          key={s.href}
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

            <ServiceList vertical={s} className="mt-5 mb-7" />

            <Link
              href={s.href}
              className="mt-auto flex items-center justify-between pt-2 font-body text-sm font-medium text-accent"
            >
              <span>Explore {s.title}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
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
          <div
            key={s.href}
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

                <ServiceList
                  vertical={s}
                  className="mt-5 grid items-start gap-x-6 sm:grid-cols-2"
                />

                <div className="mt-7">
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 font-display text-xs font-semibold tracking-wide text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                    Explore {s.title}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExplorerView() {
  const [active, setActive] = useState(0);
  const s = SERVICE_VERTICALS[active];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="grid grid-cols-2 gap-2 lg:sticky lg:top-28 lg:col-span-4 lg:flex lg:flex-col lg:self-start">
        {SERVICE_VERTICALS.map((v, i) => {
          const selected = i === active;
          return (
            <button
              key={v.href}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(i)}
              className={`cursor-pointer border-l-2 px-4 py-4 text-left transition-colors lg:px-6 lg:py-5 ${
                selected
                  ? "border-accent bg-accent/10"
                  : "border-white/10 hover:border-accent/50 hover:bg-white/[0.04]"
              }`}
            >
              <span className="font-body text-xs text-accent">{v.index}</span>
              <span
                className={`mt-1 block font-display text-base font-bold sm:text-xl lg:text-2xl ${
                  selected ? "text-foreground" : "text-muted"
                }`}
              >
                {v.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <div className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-8">
          <Image
            key={s.img}
            src={s.img}
            alt={s.imgAlt}
            title={s.imgName}
            width={1600}
            height={900}
            sizes="(max-width: 1024px) 92vw, 800px"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/20" />
          <div className="relative z-10">
            <p className="font-body text-[11px] uppercase tracking-[0.14em] text-accent">
              {s.tagline}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {s.title}
            </h2>
            <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-white/85 sm:text-base">
              {s.summary}
            </p>
            <Link
              href={s.href}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-xs font-semibold text-black"
            >
              Explore {s.title} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <ol aria-label={`${s.title} services`} className="mt-4 divide-y divide-white/10">
          {getServices(s).map((item, i) => (
            <li key={item.title} className="flex gap-5 py-6 sm:gap-8">
              <span className="w-10 shrink-0 font-display text-2xl font-bold text-accent/60 sm:text-3xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {item.title}
                </h3>
                {item.desc && (
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function ServicesOverview() {
  const [design, setDesign] = useState<DesignId>("bento");

  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-clip pt-32 pb-24 sm:pt-40 sm:pb-32"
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
          {design === "bento" && <BentoGlassGrid />}
          {design === "editorial" && <EditorialSplitList />}
          {design === "explorer" && <ExplorerView />}
        </div>
      </div>
    </section>
  );
}
