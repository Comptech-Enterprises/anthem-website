export type PillarId = "events" | "retail" | "amplify";

export type ServiceItem = {
  title: string;
  desc: string;
};

export type PillarFAQ = {
  q: string;
  a: string;
};

export type ApproachPoint = {
  title: string;
  desc: string;
};

export type PillarApproach = {
  heading: string;
  headingHighlight: string;
  lead: string;
  points: ApproachPoint[];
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
  approach?: PillarApproach;
};

const R2 = "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads";

export const SERVICE_PILLARS: Record<PillarId, ServicePillar> = {
  events: {
    id: "events",
    slug: "events-and-activations",
    eyebrow: "Events & Activations",
    titlePrefix: "Events &",
    titleHighlight: "Activations",
    metaTitle:
      "Events & Activations Agency India — Brand Activations, Live Events & Experiential Marketing | Anthem",
    metaDescription:
      "Anthem is an experiential marketing agency in India with 150+ brand activations, live events, corporate conferences, immersive installations, roadshows and trade shows delivered across 30+ cities including Delhi NCR, Mumbai and Bengaluru.",
    intro:
      "Anthem is an experiential events and brand activation agency that has produced over 150 large-scale experiences across 30+ Indian cities and international markets. From multi-day festivals and executive summits to immersive brand worlds and multi-city roadshows, we handle concept, production and on-ground delivery end to end.",
    heroImage: `${R2}/what-we-do-events.webp`,
    heroAlt: "Live events, festivals, and large-scale brand productions by Anthem",
    secondaryImage: `${R2}/what-we-do-brand-activation.webp`,
    secondaryAlt: "Immersive experiential brand activation and consumer engagement by Anthem",
    items: [
      {
        title: "Brand Activations",
        desc: "On-ground brand activation campaigns including product sampling, consumer engagement, mall activations, campus connect programs and venue-based launches. We design activations that drive measurable footfall, trials and brand recall across FMCG, spirits, tech and lifestyle categories.",
      },
      {
        title: "Large-scale and Live Events",
        desc: "End-to-end production of festivals, concerts, ticketed IPs and mass-audience live events. Anthem has delivered large-scale experiences for audiences of 5,000 to 50,000+, handling creative direction, artist management, staging and crowd logistics from concept to execution.",
      },
      {
        title: "Conferences, Summits & Corporate Events",
        desc: "Corporate conference management including leadership summits, annual offsites, award ceremonies, dealer meets and partner conferences. Our team manages delegate registration, AV production, speaker coordination and post-event reporting for organisations such as BCG, Diageo and Google.",
      },
      {
        title: "Roadshows & Outreach",
        desc: "Multi-city roadshow planning and execution across India, including mobile experiential units, college outreach tours, community engagement drives and regional product launches. Roadshows are designed for scalable, city-by-city rollout with consistent branding.",
      },
      {
        title: "Event Production & Management",
        desc: "Full-service event production covering venue scouting, stage design, sound and lighting engineering, artist and talent management, local licensing, logistics, on-site crew coordination and live show calling. Anthem's production team operates across 30+ Indian cities.",
      },
      {
        title: "Immersive Brand Experiences & Installations",
        desc: "Design and build of immersive brand worlds, interactive art installations, experience zones and technology-led activations. We create environments that drive dwell time, social sharing and emotional brand connection — from pop-up brand museums to AR/VR-enhanced installations.",
      },
      {
        title: "IP Development",
        desc: "Creation and scaling of owned and co-created experiential properties with built-in sponsorship and ticketing models. Anthem has developed IPs such as Food Talk India and Explorers Club, formats designed for multi-city scale, repeat editions and long-term brand partnerships.",
      },
      {
        title: "Exhibitions & Trade Shows",
        desc: "Exhibition stall design and fabrication, custom pavilions, product showcases, visitor engagement zones and trade show booth management. We handle everything from spatial design to on-ground build and staffing for trade exhibitions across India and international markets.",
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
        a: "Anthem produces on-ground brand activations, large-scale festivals and live concerts, corporate conferences and leadership summits, multi-city roadshows, immersive brand installations, proprietary IP development, and custom exhibition pavilions. According to the EY-BookMyShow report, India's live events and experiential marketing industry is valued at over ₹13,000 crore, and Anthem operates across all major segments within it.",
      },
      {
        q: "Which cities does Anthem execute events and activations in?",
        a: "Headquartered in Delhi NCR with offices in Mumbai and Bengaluru, Anthem has delivered 150+ brand experiences across 30+ Indian cities including Hyderabad, Pune, Chennai, Kolkata, Jaipur and Goa, as well as international markets.",
      },
      {
        q: "Does Anthem manage end-to-end event production?",
        a: "Yes. Anthem's production team handles venue scouting, stage and spatial design, sound and lighting engineering, artist and talent management, local licensing and permissions, logistics, on-site crew coordination and live show calling. We manage the entire event lifecycle from initial creative concept through post-event reporting.",
      },
      {
        q: "Can Anthem build custom experiential IPs for brands?",
        a: "Yes. Anthem has created and scaled owned experiential properties including Food Talk India and Explorers Club. We design co-created and brand-owned formats built for multi-city scale, repeat editions, ticketing and sponsorship, giving brands a recurring platform for audience engagement.",
      },
      {
        q: "What is a brand activation and why do companies invest in it?",
        a: "A brand activation is a marketing campaign that uses live, in-person experiences to drive consumer interaction with a product or brand. Companies invest in brand activations because experiential marketing generates higher recall rates than traditional advertising — industry data from Freeman shows that 91% of consumers feel more positive about a brand after attending a live event. Anthem designs activations including product sampling, mall pop-ups, campus programs and launch events.",
      },
      {
        q: "How much does it cost to organise a brand activation or corporate event in India?",
        a: "Costs vary significantly based on scale, city and format. A single-city brand activation may start from ₹5–10 lakh, while a multi-city roadshow or large-scale corporate conference can range from ₹25 lakh to several crore. Anthem provides detailed proposals after a briefing call, with transparent breakdowns covering venue, production, talent, logistics and staffing.",
      },
      {
        q: "What industries does Anthem work with for experiential marketing?",
        a: "Anthem works across FMCG, spirits and beverages, technology, automotive, luxury, fashion, real estate and financial services. Clients include global brands such as Diageo, BCG, Google and Hendrick's Gin, as well as homegrown companies scaling their consumer engagement through live events and brand activations.",
      },
      {
        q: "How does Anthem differ from other event management companies in India?",
        a: "Anthem combines experiential strategy, in-house creative and end-to-end production under one roof. Unlike traditional event management companies that focus on logistics alone, Anthem integrates brand activation design, IP development, immersive installations and digital amplification through its Amplify vertical — making it a full-service experiential marketing agency rather than a vendor.",
      },
      {
        q: "What is experiential marketing and how is it different from event management?",
        a: "Experiential marketing is a strategy that creates direct, interactive brand experiences designed to build emotional connections and drive consumer action. Event management is a subset — focused on logistics and production. Experiential marketing encompasses the broader strategic layer: brand storytelling, audience targeting, activation design, measurement and digital extension. Anthem operates as an experiential marketing agency, covering both strategy and execution.",
      },
    ],
    approach: {
      heading: "How We Build Events That Brands and Audiences",
      headingHighlight: "Remember",
      lead: "Most event agencies start with a venue and a date. Anthem starts with a brand problem — what do you need your audience to feel, do, or remember? Every activation, festival, summit and roadshow we produce is reverse-engineered from that answer, not from a production checklist.",
      points: [
        {
          title: "Strategy Before Staging",
          desc: "Every event begins with a brand and audience brief, not a production plan. We identify the experience gap — the moment where a brand message becomes a physical, shareable interaction — and design the format, flow and touchpoints around it. This is what separates experiential marketing from event management.",
        },
        {
          title: "Creative, Production and Content in One Team",
          desc: "Anthem does not outsource creative to one agency and production to another. Our strategists, designers, spatial producers and show callers work as one team from pitch to post-event wrap. The result: faster execution, fewer hand-offs, and activations where the creative idea survives all the way to the ground.",
        },
        {
          title: "Every Event Becomes Content",
          desc: "Through Anthem Amplify, every live moment is built to generate digital reach. We embed creator teams, clipping crews and social-first content producers directly into on-ground activations — so a single brand experience in one city generates weeks of online conversation across platforms.",
        },
      ],
    },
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
    areaServed: [
      "Delhi NCR",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Kolkata",
      "Jaipur",
      "Goa",
      "India",
    ],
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
