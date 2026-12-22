import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ServicePillarPage from "@/components/ServicePillarPage";
import PageFAQ from "@/components/PageFAQ";
import PillarApproach from "@/components/PillarApproach";
import { SERVICE_PILLARS, buildPillarSchemas } from "@/data/service-pillars";

const EnquiryForm = dynamic(() => import("@/components/EnquiryForm"));
const Footer = dynamic(() => import("@/components/Footer"));

const pillar = SERVICE_PILLARS.events;
const { serviceSchema, faqSchema, breadcrumbSchema } = buildPillarSchemas(pillar);

export const metadata: Metadata = {
  title: pillar.metaTitle,
  description: pillar.metaDescription,
  alternates: { canonical: `/${pillar.slug}` },
  openGraph: {
    title: `${pillar.metaTitle} | Anthem`,
    description: pillar.metaDescription,
    url: `https://theanthem.in/${pillar.slug}`,
    siteName: "Anthem",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: pillar.heroImage,
        width: 1200,
        height: 630,
        alt: pillar.heroAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pillar.metaTitle} | Anthem`,
    description: pillar.metaDescription,
    images: [pillar.heroImage],
  },
};

export default function EventsAndActivationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <ServicePillarPage pillar={pillar} />
        <PageFAQ faqs={pillar.faqs} />
        {pillar.approach && <PillarApproach approach={pillar.approach} />}
        <EnquiryForm />
      </main>
      <Footer />
    </>
  );
}
