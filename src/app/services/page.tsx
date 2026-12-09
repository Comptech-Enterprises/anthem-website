import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ServicesPage from "@/components/ServicesPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services — Events, Retail, Amplify & Owned IPs | Anthem",
  description:
    "Explore Anthem's services: events and activations, retail experiences, Amplify creator and digital marketing, and owned IPs across India.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <ServicesPage />
      </main>
      <Footer />
    </>
  );
}
