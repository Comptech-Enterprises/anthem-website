import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import VendorPage from "@/components/VendorPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Introduce Your Services",
  description:
    "Register your business as a vendor with Anthem. Share your contact details, the services you offer and the cities you work in.",
  alternates: { canonical: "/vendors" },
  // Demo page: keep it out of search until the form saves submissions.
  robots: { index: false, follow: false },
};

export default function Vendors() {
  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <VendorPage />
      </main>
      <Footer />
    </>
  );
}
