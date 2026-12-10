"use client";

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

export default function ServicesOverview() {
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
        <div className="mb-12 lg:mb-14">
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
        </div>

        <EditorialSplitList />
      </div>
    </section>
  );
}
