import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ContactPage from "@/components/ContactPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us — Anthem | Experiential Marketing Agency India",
  description:
    "Get in touch with Anthem for brand activations, events, retail experiences and creative campaigns. Reach our team in Delhi NCR, Mumbai and Bengaluru.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}
