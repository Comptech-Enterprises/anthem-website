import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Roboto, Playwrite_NZ_Basic } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

// Handwriting/display accent font. Has no subsets (preload auto-disabled).
const playwrite = Playwrite_NZ_Basic({
  variable: "--font-playwrite",
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Anthem | Integrated Creative Marketing Agency in India",
    template: "%s | Anthem",
  },
  description:
    "Anthem is an integrated creative marketing agency helping brands connect with people through ideas, experiences and culture, with a presence in Delhi NCR, Mumbai and Bengaluru.",
  keywords: [
    "experiential marketing agency India",
    "creative marketing agency India",
    "brand activation agency",
    "event management company India",
    "experiential marketing company India",
    "live events agency Delhi",
    "brand experience agency",
    "corporate events India",
    "BTL agency India",
    "digital campaigns India",
  ],
  icons: {
    icon: "/logo.webp",
    apple: "/logo.webp",
  },
  verification: {
    google: "9oULDvmqmUDX2qp5DFvHGseyDvjdJNLbeOcQkwc9-Ks",
  },
  applicationName: "Anthem",
  appleWebApp: {
    title: "Anthem",
  },
  metadataBase: new URL("https://theanthem.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://theanthem.in",
    siteName: "Anthem",
    title:
      "Anthem | Integrated Creative Marketing Agency in India",
    description:
      "Anthem is an integrated creative marketing agency helping brands connect with people through ideas, experiences and culture, with a presence in Delhi NCR, Mumbai and Bengaluru.",
    images: [
      {
        url: "/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Anthem — Integrated Creative Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anthem | Integrated Creative Marketing Agency in India",
    description:
      "Anthem is an integrated creative marketing agency helping brands connect with people through ideas, experiences and culture, with a presence in Delhi NCR, Mumbai and Bengaluru.",
    images: [
      "/og-default.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${roboto.variable} ${playwrite.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preconnect"
          href="https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev"
          crossOrigin="anonymous"
        />
        <link
          rel="dns-prefetch"
          href="https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev"
        />
        <Script id="js-detect" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js')`}
        </Script>
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SF309M7PPP"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-SF309M7PPP');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Google Site Name structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Anthem",
              alternateName: [
                "The Anthem",
                "Anthem Agency",
                "Anthem India",
                "theanthem.in",
              ],
              url: "https://theanthem.in",
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Anthem",
              url: "https://theanthem.in",
              logo: "https://theanthem.in/logo.png",
              description:
                "Anthem is an integrated creative marketing agency in India, with a presence in Delhi NCR, Mumbai and Bengaluru.",
              foundingDate: "2014",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1st floor, 134, D Block Rd, Dr Ambedkar Colony, Chhatarpur",
                addressLocality: "New Delhi",
                addressRegion: "Delhi",
                postalCode: "110074",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.instagram.com/theanthemindia/",
                "https://www.linkedin.com/company/theanthemindia/",
              ],
              numberOfEmployees: {
                "@type": "QuantitativeValue",
                minValue: 30,
              },
              knowsAbout: [
                "Experiential Marketing",
                "Brand Activations",
                "Live Events",
                "Corporate Events",
                "Festival Management",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
