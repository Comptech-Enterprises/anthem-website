interface ContactFAQ {
  q: string;
  /** Plain-text answer. Used verbatim for the FAQPage JSON-LD. */
  a: string;
  /** Phrase inside `a` that becomes the single internal link in the visible answer. */
  link: { text: string; href: string };
}

export const contactFAQs: ContactFAQ[] = [
  {
    q: "How do I request a quote from Anthem?",
    a: "Anthem provides project estimates through a structured briefing process. Clients submit their event objectives, expected audience size, preferred cities, and timeline through Anthem's enquiry form. Anthem's strategy team typically responds within 48 hours with a tailored scope-of-work and transparent cost breakdown for each activation.",
    link: { text: "enquiry form", href: "#enquiry-form" },
  },
  {
    q: "Which cities does Anthem operate in?",
    a: "Anthem delivers experiential marketing campaigns across 30+ Indian cities. Primary hubs include Delhi NCR, Mumbai, and Bengaluru, with established vendor networks in Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, and Jaipur. Anthem's experiential marketing services extend to tier-2 and tier-3 cities for nationwide brand activation rollouts.",
    link: { text: "Delhi NCR", href: "/brand-activations-in-delhi" },
  },
  {
    q: "How far in advance should I book Anthem for an event?",
    a: "Anthem recommends 6–8 weeks lead time for large-scale brand activations, product launches, and multi-city campaigns. Smaller single-city activations can be planned within 3–4 weeks. Early briefing allows Anthem's creative and production teams to develop original concepts. Submit a brief to begin the planning process.",
    link: { text: "brand activations", href: "/events-and-activations" },
  },
  {
    q: "What services does Anthem provide as an experiential marketing agency?",
    a: "Anthem is a full-service experiential marketing agency offering brand activations, retail experiences, corporate events, and digital-physical campaigns. Services span concept development, venue sourcing, fabrication, artist and talent management, on-ground logistics, and post-event analytics. Anthem handles end-to-end execution so brands focus on strategy.",
    link: { text: "full-service experiential marketing agency", href: "/services" },
  },
  {
    q: "What is the typical budget range for an Anthem activation?",
    a: "Anthem structures pricing by scope, city count, and production complexity. Single-city activations typically start from INR 5–10 lakhs, while multi-city campaigns and large-format launches scale based on venue, fabrication, and talent requirements. Request a custom quote with your objectives for a transparent, itemised estimate.",
    link: { text: "Request a custom quote", href: "#enquiry-form" },
  },
  {
    q: "Can Anthem manage multi-city events and nationwide campaigns?",
    a: "Anthem has executed 500+ events across 30+ cities for 200+ brands, including simultaneous multi-city launches and quarter-long retail campaigns. Anthem's regional production teams and vendor network enable consistent brand experience delivery from Delhi NCR to tier-3 towns.",
    link: { text: "500+ events", href: "/our-work" },
  },
  {
    q: "Does Anthem work with international brands entering the Indian market?",
    a: "Anthem partners with Fortune 500 FMCG, automotive, technology, and lifestyle brands entering India. Anthem provides end-to-end experiential strategy covering cultural adaptation, regional audience targeting, city-specific vendor sourcing, and compliance logistics. Anthem's local expertise helps global brands launch with market-relevant activations across India.",
    link: { text: "global brands", href: "/services/world-class-festival-india" },
  },
];

/** Visible-FAQ shape: the answer is the plain text with its one link wrapped in an anchor. */
export const contactFAQsWithLinks = contactFAQs.map(({ q, a, link }) => ({
  q,
  a: a.replace(link.text, `<a href="${link.href}">${link.text}</a>`),
}));

export const contactFAQStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFAQs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
};
