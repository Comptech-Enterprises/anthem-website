"use client";

import Reveal from "./Reveal";
import AnimatedHeading from "./AnimatedHeading";
import Image from "next/image";
import Link from "next/link";

export const cards = [
  {
    title: "Events and Activation",
    desc: "Live experiences, brand activations and large-scale events across 30+ Indian cities.",
    name: "Events & Activations — Live Events, Corporate Summits & Brand Activations by Anthem",
    alt: "Live events, festivals, and brand activations produced by Anthem",
    href: "/events-and-activations",
    img: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/what-we-do-events.webp",
  },
  {
    title: "Retail",
    desc: "Store design, pop-ups, flagship launches and multi-store rollouts nationwide.",
    name: "Retail Experiences — Store Design, Pop-Ups & Multi-Store Rollouts by Anthem",
    alt: "Smirnoff retail activation and consumer brand experience produced by Anthem",
    href: "/retail",
    img: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/what-we-do-retail.webp",
    imgPosition: "object-[center_22%]",
  },
  {
    title: "Amplify",
    desc: "Creator collaborations, content production, media seeding and digital campaigns.",
    name: "Anthem Amplify — Creators, Seeding, Media & Brand Production by Anthem",
    alt: "Creator collaboration and digital brand campaign produced by Anthem Amplify",
    href: "/amplify",
    img: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/jb-motorcade-activation.webp",
    imgPosition: "object-[center_25%]",
  },
  {
    title: "Owned IPs",
    desc: "Cultural and lifestyle platforms built, scaled and operated by Anthem.",
    name: "Owned IPs — Cultural & Lifestyle Platforms by Anthem",
    alt: "Owned IPs and cultural lifestyle festivals curated by Anthem",
    href: "/our-work#owned-ips",
    img: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/what-we-do-owned-ip.webp",
  },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" aria-label="What We Do" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[700px] rounded-full opacity-[0.05]"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />

      <div className="container-x relative">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-hand text-lg text-accent">
              <span className="h-px w-10 bg-accent" />
              Our Expertise
            </p>
          </Reveal>
          <AnimatedHeading
            text="What We Do"
            highlight="We Do"
            className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={0.08 * i}>
              <Link
                href={card.href}
                className="group relative block overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={card.img}
                    alt={card.alt}
                    title={card.name}
                    width={1600}
                    height={1000}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                    quality={60}
                    className={`absolute inset-0 h-full w-full object-cover ${
                      "imgPosition" in card && card.imgPosition ? card.imgPosition : "object-center"
                    }`}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 transition-opacity group-hover:from-black/90" />

                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-white/70">
                    {card.desc}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.35}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-accent bg-accent/10 px-8 py-3.5 font-display text-sm font-semibold text-accent transition-all duration-300 hover:bg-accent hover:text-white"
            >
              Check All Services
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
