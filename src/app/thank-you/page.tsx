import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your enquiry has reached the Anthem team.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

/**
 * Where Zoho CRM sends a visitor once it accepts a lead. The site's forms load it
 * in a hidden frame, so it stays free of the usual navigation and animation.
 */
export default function ThankYouPage() {
  return (
    <main className="container-x flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
      <div
        aria-hidden="true"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent"
      >
        ✓
      </div>
      <h1 className="font-display text-4xl font-bold sm:text-5xl">
        Thank <span className="text-gradient">You</span>
      </h1>
      <p className="max-w-md font-body leading-relaxed text-muted">
        We have your enquiry. Our team will review it and get back to you shortly.
      </p>
      <Link
        href="/"
        className="mt-3 rounded-full bg-accent px-8 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-accent/90"
      >
        Back to home
      </Link>
    </main>
  );
}
