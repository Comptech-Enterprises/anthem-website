export type Award = {
  /** Who gives the award, e.g. "WOW Awards Asia". */
  name: string;
  /** Category or title won, e.g. "Best Brand Activation". */
  title?: string;
  /** Campaign or event it was won for. */
  project?: string;
  year?: number;
  image?: { src: string; alt: string };
  /** Made-up details for the demo. Shows a "Sample" label and keeps the page out of search. */
  sample?: boolean;
};

/**
 * Shown on /awards in this order. Everything marked `sample` is placeholder
 * text: replace it with details the client has confirmed, then remove the flag.
 */
export const awards: Award[] = [
  { name: "WOW Awards Asia", title: "Brand Activation of the Year", project: "Campaign name", year: 2025, sample: true },
  { name: "BUCS Shows of India", title: "Best Live Event", project: "Event name", year: 2025, sample: true },
  { name: "Award name", title: "Best Experiential Campaign", project: "Campaign name", year: 2024, sample: true },
  { name: "Award name", title: "Best Retail Experience", project: "Store launch name", year: 2024, sample: true },
  { name: "Award name", title: "Best Corporate Event", project: "Event name", year: 2023, sample: true },
  { name: "Award name", title: "Best Creator Campaign", project: "Campaign name", year: 2023, sample: true },
];
