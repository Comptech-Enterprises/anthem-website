"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { cards } from "./WhatWeDo";
import { SERVICE_PILLARS } from "@/data/service-pillars";

const bulletsByHref: Record<string, string[]> = {
  "/events-and-activations": SERVICE_PILLARS.events.items.slice(0, 4).map((i) => i.title),
  "/retail": SERVICE_PILLARS.retail.items.slice(0, 4).map((i) => i.title),
  "/amplify": SERVICE_PILLARS.amplify.items.slice(0, 4).map((i) => i.title),
  "/our-work#owned-ips": ["Food Talk India", "Explorers Club", "Cultural Festivals", "Lifestyle Platforms"],
};

const services = cards.map((c, i) => ({
  ...c,
  num: String(i + 1).padStart(2, "0"),
  bullets: bulletsByHref[c.href] ?? [],
}));

const designs = [
  { id: "image", label: "Image Cards" },
  { id: "rows", label: "Split Rows" },
  { id: "glass", label: "Glass Grid" },
] as const;

type DesignId = (typeof designs)[number]["id"];

function ReadMore() {
  return (
    <span className="inline-flex items-center gap-2 font-body text-sm font-medium text-accent">
      Click to read
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        &rarr;
      </span>
    </span>
  );
}

function ImageCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {services.map((s, i) => (
        <Reveal key={s.href} delay={i * 0.06}>
          <Link
            href={s.href}
            className="group relative block overflow-hidden rounded-2xl border border-accent/50 transition-all duration-300 hover:border-accent hover:shadow-[0_8px_32px_-8px_var(--accent-glow)]"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={s.img}
                alt={s.alt}
                title={s.name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">{s.title}</h2>
              <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-white/75">{s.desc}</p>
            </div>
            <span className="absolute bottom-4 right-5 flex items-center gap-2 font-body text-sm font-medium text-white transition-colors duration-300 group-hover:text-accent">
              Click to read
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

function SplitRows() {
  return (
    <div className="space-y-6">
      {services.map((s, i) => (
        <Reveal key={s.href} delay={i * 0.06}>
          <Link
            href={s.href}
            className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-accent/50 lg:min-h-[280px] ${
              i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <div className="relative aspect-[16/9] lg:aspect-auto lg:w-2/5">
              <Image
                src={s.img}
                alt={s.alt}
                title={s.name}
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-10">
              <span className="mb-3 font-display text-sm font-semibold text-accent">{s.num}</span>
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">{s.title}</h2>
              <p className="mt-3 max-w-lg font-body text-base leading-relaxed text-white/70">{s.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-white/[0.12] px-3 py-1 font-body text-xs text-white/60"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ReadMore />
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

function GlassGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {services.map((s, i) => (
        <Reveal key={s.href} delay={i * 0.06}>
          <Link
            href={s.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.05] p-7 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 hover:border-accent/50 hover:shadow-[0_28px_80px_-32px_var(--accent-glow)] sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 z-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30">
              <Image
                src={s.img}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative z-10 flex flex-1 flex-col">
              <span className="font-display text-4xl font-bold text-accent/40">{s.num}</span>
              <h2 className="mt-4 font-display text-2xl font-bold text-foreground">{s.title}</h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/70">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 font-body text-sm text-white/60">
                    <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6 text-right">
                <ReadMore />
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  const [design, setDesign] = useState<DesignId>("image");

  return (
    <div className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="container-x">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-4 font-hand text-lg text-accent">What We Do</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-white/70">
              Events, retail, digital and owned platforms. Everything under one roof, from first idea to on-ground delivery.
            </p>
          </div>
        </Reveal>

        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Design layout"
            className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] p-1"
          >
            {designs.map((d) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={design === d.id}
                onClick={() => setDesign(d.id)}
                className={`rounded-full px-4 py-2 font-body text-sm transition-colors sm:px-6 ${
                  design === d.id
                    ? "bg-accent text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div key={design}>
          {design === "image" && <ImageCards />}
          {design === "rows" && <SplitRows />}
          {design === "glass" && <GlassGrid />}
        </div>
      </div>
    </div>
  );
}
