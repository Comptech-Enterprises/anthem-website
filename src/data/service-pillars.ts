export type PillarId = "events" | "retail" | "amplify";

export type ServiceItem = {
  title: string;
  desc: string;
};

export type PillarFAQ = {
  q: string;
  a: string;
};

export type ServicePillar = {
  id: PillarId;
  slug: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  items: ServiceItem[];
  caseSlugs: string[];
  otherPillars: { href: string; name: string }[];
  faqs: PillarFAQ[];
};

const R2 = "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads";

export const SERVICE_PILLARS: Record<PillarId, ServicePillar> = {
  events: {
    id: "events",
    slug: "events-and-activations",
    eyebrow: "Events & Activations",
    titlePrefix: "Events &",
    titleHighlight: "Activations",
    metaTitle: "Events & Activations — Live Events, Brand Activations & Corporate Summits",
    metaDescription:
      "Anthem delivers brand activations, large-scale live events, corporate conferences, roadshows, immersive installations, IP development and trade show production across India and internationally.",
    intro:
      "From large-scale festivals and executive summits to immersive brand worlds and multi-city roadshows across India and internationally.",
    heroImage: `${R2}/what-we-do-events.webp`,
    heroAlt: "Live events, festivals, and large-scale brand productions by Anthem",
    secondaryImage: `${R2}/what-we-do-brand-activation.webp`,
    secondaryAlt: "Immersive experiential brand activation and consumer engagement by Anthem",
    items: [
      {
        title: "Brand Activations",
        desc: "On-ground activations, sampling, launches and consumer engagement at malls, campuses and venues.",
      },
      {
        title: "Large-scale and Live Events",
        desc: "Festivals, concerts, ticketed IPs and mass-audience experiences, from concept to crowd.",
      },
      {
        title: "Conferences, Summits & Corporate Events",
        desc: "Leadership meets, offsites, award nights, dealer and partner conferences.",
      },
      {
        title: "Roadshows & Outreach",
        desc: "Multi-city tours, mobile experiences, college, community and regional outreach.",
      },
      {
        title: "Event Production & Management",
        desc: "Venue, stage, sound, light, talent, logistics, permissions and show calling.",
      },
      {
        title: "Immersive Brand Experiences & Installations",
        desc: "Brand worlds, art installations, experience zones and interactive tech.",
      },
      {
        title: "IP Development",
        desc: "Owned and co-created formats built to scale, with sponsorship and ticketing.",
      },
      {
        title: "Exhibitions & Trade Shows",
        desc: "Stall design and build, pavilions, product showcases and visitor engagement.",
      },
    ],
    caseSlugs: [
      "world-class-festival-india",
      "bcg-india-leadership-meet",
      "hendricks-house-of-oddities",
    ],
    otherPillars: [
      { href: "/retail", name: "Retail" },
      { href: "/amplify", name: "Amplify" },
    ],
    faqs: [
      {
        q: "What types of events and brand activations does Anthem produce?",
        a: "Anthem handles on-ground brand activations, large-scale festivals and live concerts, corporate conferences and leadership summits, multi-city roadshows, immersive installations, proprietary IP development, and custom exhibition pavilions.",
      },
      {
        q: "Which cities does Anthem execute events and activations in?",
        a: "Headquartered in Delhi NCR with an active presence in Mumbai and Bengaluru, Anthem has executed 150+ brand experiences across 30+ Indian cities as well as international markets.",
      },
      {
        q: "Does Anthem manage end-to-end production, permissions and show calling?",
        a: "Yes. Our production team oversees venue scouting, stage and spatial design, sound and lighting, artist and talent management, local licensing and permissions, logistics, and live show calling.",
      },
      {
        q: "Can Anthem build custom experiential IPs for brands?",
        a: "Yes. Drawing on our experience creating and scaling owned properties like Food Talk India and Explorers Club, we design co-created and brand-owned formats built for multi-city scale, ticketing, and sponsorship.",
      },
    ],
  },

  retail: {
    id: "retail",
    slug: "retail",
    eyebrow: "Retail",
    titlePrefix: "Retail",
    titleHighlight: "Experiences",
    metaTitle: "Retail Experiences — Store Design, Pop-Ups, In-Store Branding & Rollouts",
    metaDescription:
      "Anthem designs and executes retail strategy, in-store branding, flagship store launches, retail activations, mall and travel retail pop-ups, shopper marketing and multi-store rollouts across India.",
    intro:
      "Store concepts, flagship launches, travel retail pop-ups, shopper marketing and audited multi-store rollouts built for discovery and conversion.",
    heroImage: `${R2}/projects-ARKS-1.webp`,
    heroAlt: "ARKS flagship retail store launch and brand experience by Anthem",
    secondaryImage: `${R2}/projects-ARKS-2.webp`,
    secondaryAlt: "Interactive retail installation and studio space at ARKS flagship launch",
    items: [
      {
        title: "Retail Strategy & Design",
        desc: "Store concepts, customer journeys, format design and visual merchandising guidelines.",
      },
      {
        title: "In-store Branding",
        desc: "Signage, displays, POSM, window dressing and shelf visibility.",
      },
      {
        title: "Store Experiences",
        desc: "Flagship launches, shop-in-shops, experience zones and in-store events.",
      },
      {
        title: "Retail Activations",
        desc: "Promoter-led sampling, product demos, festive and seasonal in-store campaigns.",
      },
      {
        title: "Pop-ups & Kiosks",
        desc: "Pop-up stores, mall kiosks, high-street and travel retail installations.",
      },
      {
        title: "Shopper & Trade Marketing",
        desc: "Shopper promotions, trade programs, retailer engagement and channel incentives.",
      },
      {
        title: "Retail Production & Rollouts",
        desc: "Fabrication, installation and multi-store rollouts, with audits and reporting.",
      },
    ],
    caseSlugs: ["arks-store-launch", "whisky-experiments", "chambal-gin"],
    otherPillars: [
      { href: "/events-and-activations", name: "Events & Activations" },
      { href: "/amplify", name: "Amplify" },
    ],
    faqs: [
      {
        q: "What retail marketing and spatial services does Anthem offer?",
        a: "Anthem covers retail strategy and store design, in-store branding and POSM, flagship store launches and shop-in-shops, promoter-led retail activations, mall and travel retail pop-ups, shopper and trade marketing, and multi-store rollouts.",
      },
      {
        q: "Can Anthem manage multi-city retail rollouts with audits?",
        a: "Yes. We manage fabrication, installation, and pan-India multi-store rollouts across 30+ cities with structured on-ground audits and post-installation reporting.",
      },
      {
        q: "Does Anthem design and launch flagship stores and pop-ups?",
        a: "Yes. From spatial design and visual merchandising to launch-day crowd management, installations, and guest curation — as delivered for projects like ARKS: A Ranbir Kapoor Studio — we handle both build and launch.",
      },
      {
        q: "How does Anthem connect retail activations with digital visibility?",
        a: "Our Retail vertical plugs directly into Anthem Amplify, allowing flagship launches, pop-ups, and in-store activations to be paired with creator visits, seeding drops, and real-time social coverage.",
      },
    ],
  },

  amplify: {
    id: "amplify",
    slug: "amplify",
    eyebrow: "Amplify",
    titlePrefix: "Anthem",
    titleHighlight: "Amplify",
    metaTitle: "Anthem Amplify — Creators, Seeding, Media, Memes, Content & Brand Production",
    metaDescription:
      "Anthem Amplify connects brands with culture through product seeding, media buying, creator marketing, digital strategy, meme marketing, owned media IPs, brand films and experience-to-content campaigns.",
    intro:
      "Creator ecosystems, seeding drops, brand films, culture-led content and owned media built to turn brand moments into conversation.",
    heroImage: `${R2}/what-we-do-digital.webp`,
    heroAlt: "Digital campaigns, creator collaborations, and content production by Anthem",
    secondaryImage: `${R2}/sliders-12.webp`,
    secondaryAlt: "Creator-led brand campaign and experiential pop-up content by Anthem",
    items: [
      {
        title: "Seeding",
        desc: "Product seeding and gifting, launch kits, sampling, always-on seeding calendars.",
      },
      {
        title: "Media",
        desc: "Media planning and buying, paid amplification, partnership ads, page networks, clipping.",
      },
      {
        title: "Creators",
        desc: "Nano to celebrity influencers, ambassadors, collectives, regional and UGC creators.",
      },
      {
        title: "Digital",
        desc: "Digital and social strategy, always-on content, community management, reporting.",
      },
      {
        title: "Memes & Culture",
        desc: "Meme marketing, trend-led content, moment marketing, meme-led launches.",
      },
      {
        title: "Owned Media & IPs",
        desc: "Branded content on Food Talk India and Explorers Club, publisher partnerships.",
      },
      {
        title: "Creative & Brand",
        desc: "Brand strategy, verbal and visual identity, campaign ideas, key visuals.",
      },
      {
        title: "Production",
        desc: "Brand films and video from script to final cut, photography, print and collateral.",
      },
      {
        title: "Web & Experience Design",
        desc: "Websites, campaign microsites, immersive and interactive brand experiences.",
      },
      {
        title: "Experience to Content",
        desc: "Turning events into creator-led content, live coverage and stories.",
      },
    ],
    caseSlugs: [
      "por-amor-potluck-don-julio",
      "hiring-campaign-diageo-india",
      "roku-gin-come-alive",
    ],
    otherPillars: [
      { href: "/events-and-activations", name: "Events & Activations" },
      { href: "/retail", name: "Retail" },
    ],
    faqs: [
      {
        q: "What is Anthem Amplify?",
        a: "Anthem Amplify is Anthem's digital, creator, creative and production vertical — spanning product seeding, paid media, influencer ecosystems, social strategy, meme marketing, owned media IPs, brand films, web design and experience-to-content.",
      },
      {
        q: "Is Anthem Amplify available as a standalone retainer or per campaign?",
        a: "Both. Brands partner with Anthem Amplify for standalone launches, seeding drops and film production, as well as always-on monthly retainers for social, creator management and media amplification.",
      },
      {
        q: "What creator tiers does Anthem work with?",
        a: "We manage full-spectrum creator ecosystems — from nano, regional and UGC creators to lifestyle collectives, brand ambassadors and celebrity talent across India.",
      },
      {
        q: "How does Experience to Content work for live events?",
        a: "We embed dedicated content, clipping and creator teams directly into on-ground activations and festivals so physical brand moments immediately translate into high-reach digital stories and social conversation.",
      },
    ],
  },
};

export function buildPillarSchemas(pillar: ServicePillar) {
  const url = `https://theanthem.in/${pillar.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${pillar.titlePrefix} ${pillar.titleHighlight}`,
    description: pillar.metaDescription,
    url,
    provider: {
      "@type": "Organization",
      name: "Anthem",
      url: "https://theanthem.in",
    },
    areaServed: ["Delhi NCR", "Mumbai", "Bengaluru", "India"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${pillar.eyebrow} Services`,
      itemListElement: pillar.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.desc,
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pillar.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://theanthem.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pillar.eyebrow,
        item: url,
      },
    ],
  };

  return { serviceSchema, faqSchema, breadcrumbSchema };
}
