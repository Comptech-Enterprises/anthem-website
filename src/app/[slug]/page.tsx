import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import LocationServicePage from "@/components/LocationServicePage";
import { getAllSlugs, getServiceCity } from "@/data/location-services";

const Founders = dynamic(() => import("@/components/Founders"));
const EnquiryForm = dynamic(() => import("@/components/EnquiryForm"));
const Footer = dynamic(() => import("@/components/Footer"));

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = getServiceCity(slug);
  if (!match) return { title: "Anthem" };

  const { service, city } = match;
  const pageTitle = `${service.name} Company in ${city.name}`;
  const fullTitle = `${pageTitle} | Anthem`;
  const description = `Anthem, an integrated creative marketing agency, delivers ${service.name.toLowerCase()} in ${city.name}. ${service.description}`;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: `/${slug}` },
    robots: { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: `https://theanthem.in/${slug}`,
      siteName: "Anthem",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/world-class.webp",
          width: 1200,
          height: 630,
          alt: `${service.name} in ${city.name} — Anthem`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export default async function ServiceCityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const match = getServiceCity(slug);
  if (!match) notFound();

  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <LocationServicePage service={match.service} city={match.city} />
        <Founders />
        <EnquiryForm />
      </main>
      <Footer />
    </>
  );
}
