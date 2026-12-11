export type HomepageService = {
  name: string;
  description: string;
  vertical: "Events & Activations" | "Retail" | "Amplify" | "Owned IPs";
};

export const HOMEPAGE_SERVICES: HomepageService[] = [
  {
    name: "Brand Activations",
    description:
      "Product launches, sampling campaigns and consumer engagement programs across 30+ Indian cities. We build activations that drive trial and conversation for FMCG, spirits, tech and lifestyle brands.",
    vertical: "Events & Activations",
  },
  {
    name: "Live Events & Festivals",
    description:
      "Concerts, festivals, ticketed IPs and mass-audience experiences for 5,000 to 50,000+ people. Creative direction, artist management, staging and crowd logistics handled in-house.",
    vertical: "Events & Activations",
  },
  {
    name: "Corporate Events",
    description:
      "Leadership summits, annual offsites, award nights, dealer meets and partner conferences. Delegate management, AV production and post-event reporting for clients including BCG and Google.",
    vertical: "Events & Activations",
  },
  {
    name: "Retail Experiences",
    description:
      "Flagship store launches, in-store branding, visual merchandising, POSM and multi-store rollouts. Spatial design through to on-ground installation and audits across 30+ cities.",
    vertical: "Retail",
  },
  {
    name: "Pop-ups & Kiosks",
    description:
      "Pop-up stores, mall kiosks and high-street installations at 80% less than permanent retail. Ideal for market testing and product launches in high-footfall locations across India.",
    vertical: "Retail",
  },
  {
    name: "Creator Collaborations",
    description:
      "Influencer marketing across India from nano creators to celebrity talent. End-to-end campaign management on Instagram, YouTube and LinkedIn with recruitment, briefing and performance reporting.",
    vertical: "Amplify",
  },
  {
    name: "Seeding & Culture",
    description:
      "Product seeding programs, meme marketing, culture-led content and trend-jacking campaigns. Launch kits, always-on seeding calendars and same-day meme production from our in-house studio.",
    vertical: "Amplify",
  },
  {
    name: "Content Production",
    description:
      "Brand films, TVC shoots, product photography, digital content and marketing collateral. Script to final cut with casting, location scouting and post-production all under one roof.",
    vertical: "Amplify",
  },
  {
    name: "Owned IPs",
    description:
      "Cultural and lifestyle platforms built and scaled in-house. Food Talk India and Explorers Club draw 1.5 lakh+ attendees across Delhi NCR, Mumbai and Bengaluru with brand partnership opportunities.",
    vertical: "Owned IPs",
  },
];

export const VERTICALS = [
  "Events & Activations",
  "Retail",
  "Amplify",
  "Owned IPs",
] as const;
