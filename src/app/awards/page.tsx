import type { Metadata } from "next";
import AwardsPage from "@/components/AwardsPage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import { awards } from "@/data/awards";

export const metadata: Metadata = {
  title: "Awards",
  description: "Awards and recognition for the events, retail and brand experiences created by Anthem.",
  alternates: { canonical: "/awards" },
  // Keep the page out of search until the sample details are replaced.
  robots: awards.some((award) => award.sample) ? { index: false, follow: false } : undefined,
};

export default function Awards() {
  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <AwardsPage />
      </main>
      <Footer />
    </>
  );
}
