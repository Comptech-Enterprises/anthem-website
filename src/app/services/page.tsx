import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ServicesOverview from "@/components/ServicesOverview";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Services — Events, Retail, Creator Marketing & Owned IPs",
  description:
    "Explore Anthem's four service verticals: Events & Activations, Retail Experiences, Anthem Amplify (Creators, Media & Production) and Owned Cultural IPs across India.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services — Events, Retail, Creator Marketing & Owned IPs | Anthem",
    description:
      "Four connected verticals covering live experiences, spatial retail, creator-led digital campaigns and proprietary cultural IPs across India.",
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
      "Explore Anthem's four service verticals: Events & Activations, Retail, Amplify and Owned IPs.",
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
    "Experiential marketing, retail design, creator marketing and proprietary cultural IPs by Anthem.",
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
