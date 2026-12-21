import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ServicesOverview from "@/components/ServicesOverview";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Services — Events, Retail, Creator Marketing & Owned IPs",
  description:
    "Explore Anthem's three core verticals: Events & Activations, Retail and Anthem Amplify (Creators, Media & Production), plus our Owned Cultural IPs.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services — Events, Retail, Creator Marketing & Owned IPs | Anthem",
    description:
      "Three core verticals and our Owned IPs, covering live experiences, spatial retail, creator-led digital campaigns and cultural platforms across India.",
    url: "https://theanthem.in/services",
    siteName: "Anthem",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/what-we-do-events.webp",
        width: 1200,
        height: 630,
        alt: "Anthem Services — Events & Activations, Retail, Amplify and Owned IPs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services — Events, Retail, Creator Marketing & Owned IPs | Anthem",
    description:
      "Explore Anthem's three core verticals: Events & Activations, Retail and Anthem Amplify, plus Owned IPs.",
    images: [
      "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/what-we-do-events.webp",
    ],
  },
};

const servicesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Anthem Services",
  description:
    "Events and activations, retail design, creator marketing and proprietary cultural IPs by Anthem.",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Events & Activations",
      url: "https://theanthem.in/events-and-activations",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Retail",
      url: "https://theanthem.in/retail",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Amplify",
      url: "https://theanthem.in/amplify",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Owned IPs",
      url: "https://theanthem.in/our-work#owned-ips",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do Anthem's three core verticals work together on a single campaign?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Anthem's three core verticals are Events and Activations, Retail and Anthem Amplify, supported by our Owned IPs. On one campaign they often run side by side. A spirits launch, for example, might start with a live event, carry on through in-store branding at retail outlets, and stay visible online through Amplify's creators and paid media. Because one team plans all of it, the brand message stays the same everywhere a customer meets it.",
      },
    },
    {
      "@type": "Question",
      name: "Which Anthem service should a brand start with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the goal. Brands that want people to try a product usually start with Events and Activations. Brands that need to sell more at the shelf or in their own stores start with Retail. Brands that want reach and conversation online start with Amplify, and brands looking for a ready audience can partner with Anthem's owned platforms. Anthem's team helps map the right mix during the first conversation.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an event activation and a retail activation at Anthem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An event activation happens at a venue, mall, campus or festival, where Anthem creates an experience people come to. A retail activation happens where the product is sold, through promoter-led sampling, product demos and festive in-store campaigns. Anthem staffs, trains and manages these retail teams so brands can drive trial and gather feedback during busy shopping periods.",
      },
    },
    {
      "@type": "Question",
      name: "Why do brands use Anthem for events, retail and digital instead of hiring separate agencies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Working with three agencies means three briefs, three timelines and three versions of the brand. Anthem keeps strategy, design, production and content under one roof, so an idea built for an event can be reused in stores and on social media without starting over. It also gives the brand one point of contact who answers for the whole campaign.",
      },
    },
    {
      "@type": "Question",
      name: "Does Anthem design stalls and pavilions for exhibitions and trade shows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem designs and fabricates exhibition stalls, custom pavilions, product showcases and visitor engagement zones. The team takes a stall from spatial design through to the build on site and staffing during the show, for trade exhibitions in India and abroad.",
      },
    },
    {
      "@type": "Question",
      name: "Can Anthem build immersive installations and tech-led brand experiences?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem creates brand worlds, art installations, pop-up museums, AR and VR setups and interactive environments. These spaces are built to keep visitors around longer and to be photographed and shared, which gives a brand reach well beyond the people who attend in person.",
      },
    },
    {
      "@type": "Question",
      name: "Does Anthem run roadshows and college outreach programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Anthem plans multi-city tours across India that can include branded vehicles that turn into experience zones, programs on college campuses, local community drives and launches in regional markets. Every stop follows the same branding and quality standards, so a brand gets a consistent experience whether the tour is in its second city or its twentieth.",
      },
    },
    {
      "@type": "Question",
      name: "Does Anthem offer shopper and trade marketing for FMCG and spirits brands?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem builds promotions for shoppers, incentive schemes for distributors and programs that keep retailers engaged, all aimed at helping products sell where the buying decision is made. The work includes setting up planograms, training retailers and tracking each campaign, mostly for FMCG and spirits brands.",
      },
    },
    {
      "@type": "Question",
      name: "Can Anthem plan and buy paid media for a campaign?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem's media desk plans and buys media on Meta, Google and YouTube, along with programmatic buying and streaming (OTT) channels. It also boosts creator content, runs partnership ads and clips content into short reels. Spend is checked every day against reach, cost per view and engagement targets.",
      },
    },
    {
      "@type": "Question",
      name: "Does Anthem create brand identities and campaign creative?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem works on brand strategy, naming, tone of voice, visual identity and campaign key visuals. Brands come in at launch stage or when they are rebranding. Each asset is made to hold up on a phone screen, in print, on a billboard and at a live event, so the brand looks the same in every format.",
      },
    },
    {
      "@type": "Question",
      name: "Can Anthem manage a brand's social media every month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Anthem handles always-on content, community management, social listening and monthly reporting. The plans are built for each platform, such as Instagram Reels, LinkedIn thought leadership and YouTube Shorts calendars, so the brand keeps one consistent voice and grows an engaged audience over time.",
      },
    },
  ],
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
      name: "Services",
      item: "https://theanthem.in/services",
    },
  ],
};

export default function ServicesOverviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <ServicesOverview />
      </main>
      <Footer />
    </>
  );
}
