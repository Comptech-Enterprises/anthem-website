import type { BlogPost } from "./types";
import experientialVsEvent from "./experiential-vs-event-marketing";

/** Newest first. */
export const posts: BlogPost[] = [experientialVsEvent];

export const categories = ["All", ...new Set(posts.map((p) => p.category))];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
