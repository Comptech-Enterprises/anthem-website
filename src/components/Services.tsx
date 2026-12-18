"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";
import AnimatedHeading from "./AnimatedHeading";
import Reveal from "./Reveal";
import { cases } from "@/data/cases";
import { SERVICE_PILLARS } from "@/data/service-pillars";

const extraWorkCards = Object.values(SERVICE_PILLARS).flatMap(
  (p) => p.extraCards ?? [],
);

const ownedIp = [
  {
    tag: "Experience Platform",
    name: "Food Talk",
    title: "Food Talk India",
    highlight: "Experience Platform",
    summary:
      "Bringing people together around food, drinks and culture. We curate experiences that celebrate the people, places and ideas behind them, and create spaces where great food, memorable drinks and meaningful connections come together.",
    href: "https://foodtalk.theanthem.in/",
    external: true,
    bg: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/food-talk-bg.webp",
    bgName: "Food Talk India — Experience Platform by Anthem",
    bgAlt: "Food Talk India culinary, drinks, and cultural experience platform by Anthem",
    glow: "rgba(235, 94, 85, 0.15)",
  },
  {
    tag: "Live Festival IP",
    name: "The Anthem",
    title: "Explorers Club",
    bg: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/explorers-club.webp",
    bgName: "Explorers Club — Live Festival IP by Anthem",
    bgAlt: "Explorers Club lifestyle, spirits, food, and music festival IP curated by Anthem",
    highlight: "1.5L+ Attendees · 3 Cities",
    summary:
      "A lifestyle and culture-led experiential IP built around spirits, flavour, food, music and more. What started as an experience has grown into a culture-led platform, attracting 1.5L+ attendees across 3 cities and building a community around discovery, connection and culture.",
    href: undefined as string | undefined,
    external: false,
    glow: "rgba(139, 127, 232, 0.18)",
  },
];

function StaggerGrid({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    kids.forEach((child) => {
      child.style.opacity = "0";
      child.style.transform = "translateY(40px)";
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          kids.forEach((child, i) => {
            child.style.transition = "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
            child.style.transitionDelay = `${i * 0.08}s`;
            child.style.opacity = "1";
            child.style.transform = "translateY(0)";
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-80px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export default function Services() {
  return (
    <section id="work" className="relative overflow-hidden pt-40 pb-28 sm:pt-48 sm:pb-36">
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 left-1/4 hidden h-[520px] w-[520px] rounded-full opacity-[0.09] sm:block"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 hidden h-[440px] w-[440px] rounded-full opacity-[0.06] sm:block"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
      />

      <div className="container-x relative">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <h1 className="mb-4 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Our Work
            </h1>
          </Reveal>
        </div>

        <div id="owned-ips" className="mb-10">
          <Reveal>
            <AnimatedHeading
              text="Owned IPs"
              highlight="IPs"
              className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl"
            />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-muted">
              Properties we created and run under our own roof.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mb-24 grid gap-6 sm:grid-cols-2">
          {ownedIp.map((ip, i) => (
              <div key={ip.title} style={{ animationDelay: `${i * 0.09}s` }}>
                <div
                  className="group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)] sm:min-h-[300px] sm:p-8"
                >
                  {ip.bg && (
                    <div
                      className="pointer-events-none absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30"
                    >
                      <Image
                        src={ip.bg}
                        alt={ip.bgAlt}
                        title={ip.bgName}
                        width={1200}
                        height={800}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />

                  <span className="absolute top-6 right-6 z-10 rounded-full border border-border/70 bg-background/60 px-3 py-1 font-body text-[10px] uppercase tracking-[0.14em] text-muted-2 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                    {ip.tag}
                  </span>

                  <div className="relative z-10 flex flex-1 flex-col pt-8">
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      {ip.title}
                    </h3>

                    <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                      {ip.summary}
                    </p>

                    {ip.href && (
                      <a
                        href={ip.href}
                        target={ip.external ? "_blank" : undefined}
                        rel={ip.external ? "noopener noreferrer" : undefined}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-auto flex items-center gap-2 border-t border-border/50 pt-7 font-body text-sm font-medium text-accent"
                      >
                        Visit website
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
          ))}
        </StaggerGrid>

        <div className="mb-10">
          <Reveal>
            <AnimatedHeading
              text="Ideas We've Brought to Life"
              highlight="Brought to Life"
              className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl"
            />
          </Reveal>
        </div>

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <div key={c.slug} style={{ animationDelay: `${i * 0.09}s` }}>
              <Link
                href={`/services/${c.slug}`}
                aria-label={`Read the ${c.title} case study`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-accent/50 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)] sm:p-8"
              >
                {c.media[0] && (
                  <div
                    className="pointer-events-none absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30"
                  >
                    <Image
                      src={c.media[0]}
                      alt={c.mediaMeta?.[0]?.alt ?? `${c.title} — ${c.company} experiential campaign by Anthem`}
                      title={c.mediaMeta?.[0]?.name ?? `${c.title} — ${c.company}`}
                      width={1200}
                      height={800}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`h-full w-full object-cover ${c.bgPosition || "object-center"}`}
                    />
                  </div>
                )}

                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />

                <span className="absolute top-6 right-6 z-10 rounded-full border border-border/70 bg-background/60 px-3 py-1 font-body text-[10px] uppercase tracking-[0.14em] text-muted-2 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                  {c.tags[0]}
                </span>

                <div className="relative flex flex-1 flex-col pt-8">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    {c.title}
                  </h3>

                  <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                    {c.summary}
                  </p>

                  <span className="mt-auto flex items-center gap-2 border-t border-border/50 pt-7 font-body text-sm font-medium text-accent">
                    View case study
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </div>
          ))}

          {extraWorkCards.map((card, i) => (
            <div
              key={card.title}
              style={{ animationDelay: `${(cases.length + i) * 0.09}s` }}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-accent/50 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)] sm:p-8">
                <div className="pointer-events-none absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    title={card.imageName}
                    width={793}
                    height={1024}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`h-full w-full object-cover ${card.bgPosition || "object-center"}`}
                  />
                </div>

                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />

                <span className="absolute top-6 right-6 z-10 rounded-full border border-border/70 bg-background/60 px-3 py-1 font-body text-[10px] uppercase tracking-[0.14em] text-muted-2 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                  {card.tag}
                </span>

                <div className="relative flex flex-1 flex-col pt-8">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    {card.title}
                  </h3>

                  <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                    {card.summary}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
