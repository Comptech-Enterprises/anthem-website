"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import PageFAQ from "./PageFAQ";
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
  imgPosition?: string;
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
    img: `${R2}/what-we-do-retail.webp`,
    imgName:
      "Retail Experiences — Store Design, Pop-Ups & Multi-Store Rollouts by Anthem",
    imgAlt: "Smirnoff retail activation and consumer brand experience produced by Anthem",
    imgPosition: "object-[center_22%]",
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
    img: `${R2}/jb-motorcade-activation.webp`,
    imgName:
      "Anthem Amplify — Creators, Seeding, Media & Brand Production by Anthem",
    imgAlt:
      "Creator collaboration and digital brand campaign produced by Anthem Amplify",
    imgPosition: "object-[center_25%]",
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
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    s.imgPosition ?? "object-center"
                  }`}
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

const SERVICES_FAQS = [
  {
    q: "How do Anthem’s three core verticals work together on a single campaign?",
    a: "Anthem’s three core verticals are Events and Activations, Retail and Anthem Amplify, supported by our Owned IPs. On one campaign they often run side by side. A spirits launch, for example, might start with a live event, carry on through in-store branding at retail outlets, and stay visible online through Amplify’s creators and paid media. Because one team plans all of it, the brand message stays the same everywhere a customer meets it.",
  },
  {
    q: "Which Anthem service should a brand start with?",
    a: "It depends on the goal. Brands that want people to try a product usually start with Events and Activations. Brands that need to sell more at the shelf or in their own stores start with Retail. Brands that want reach and conversation online start with Amplify, and brands looking for a ready audience can partner with Anthem’s owned platforms. Anthem’s team helps map the right mix during the first conversation.",
  },
  {
    q: "What is the difference between an event activation and a retail activation at Anthem?",
    a: "An event activation happens at a venue, mall, campus or festival, where Anthem creates an experience people come to. A retail activation happens where the product is sold, through promoter-led sampling, product demos and festive in-store campaigns. Anthem staffs, trains and manages these retail teams so brands can drive trial and gather feedback during busy shopping periods.",
  },
  {
    q: "Why do brands use Anthem for events, retail and digital instead of hiring separate agencies?",
    a: "Working with three agencies means three briefs, three timelines and three versions of the brand. Anthem keeps strategy, design, production and content under one roof, so an idea built for an event can be reused in stores and on social media without starting over. It also gives the brand one point of contact who answers for the whole campaign.",
  },
  {
    q: "Does Anthem design stalls and pavilions for exhibitions and trade shows?",
    a: "Yes. Anthem designs and fabricates exhibition stalls, custom pavilions, product showcases and visitor engagement zones. The team takes a stall from spatial design through to the build on site and staffing during the show, for trade exhibitions in India and abroad.",
  },
  {
    q: "Can Anthem build immersive installations and tech-led brand experiences?",
    a: "Yes. Anthem creates brand worlds, art installations, pop-up museums, AR and VR setups and interactive environments. These spaces are built to keep visitors around longer and to be photographed and shared, which gives a brand reach well beyond the people who attend in person.",
  },
  {
    q: "Does Anthem run roadshows and college outreach programs?",
    a: "Anthem plans multi-city tours across India that can include branded vehicles that turn into experience zones, programs on college campuses, local community drives and launches in regional markets. Every stop follows the same branding and quality standards, so a brand gets a consistent experience whether the tour is in its second city or its twentieth.",
  },
  {
    q: "Does Anthem offer shopper and trade marketing for FMCG and spirits brands?",
    a: "Yes. Anthem builds promotions for shoppers, incentive schemes for distributors and programs that keep retailers engaged, all aimed at helping products sell where the buying decision is made. The work includes setting up planograms, training retailers and tracking each campaign, mostly for FMCG and spirits brands.",
  },
  {
    q: "Can Anthem plan and buy paid media for a campaign?",
    a: "Yes. Anthem’s media desk plans and buys media on Meta, Google and YouTube, along with programmatic buying and streaming (OTT) channels. It also boosts creator content, runs partnership ads and clips content into short reels. Spend is checked every day against reach, cost per view and engagement targets.",
  },
  {
    q: "Does Anthem create brand identities and campaign creative?",
    a: "Yes. Anthem works on brand strategy, naming, tone of voice, visual identity and campaign key visuals. Brands come in at launch stage or when they are rebranding. Each asset is made to hold up on a phone screen, in print, on a billboard and at a live event, so the brand looks the same in every format.",
  },
  {
    q: "Can Anthem manage a brand’s social media every month?",
    a: "Yes. Anthem handles always-on content, community management, social listening and monthly reporting. The plans are built for each platform, such as Instagram Reels, LinkedIn thought leadership and YouTube Shorts calendars, so the brand keeps one consistent voice and grows an engaged audience over time.",
  },
];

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
                Three core verticals and our Owned IPs, covering live experiences, spatial
                retail, creator-led digital campaigns and proprietary cultural
                IPs.
              </p>
            </Reveal>
          </div>
        </div>

        <EditorialSplitList />
      </div>

      <PageFAQ faqs={SERVICES_FAQS} />
    </section>
  );
}
