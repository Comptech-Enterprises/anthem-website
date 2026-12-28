export interface BlogAuthor {
  name: string;
  role: string;
  /** Square photo in /public. */
  photo: string;
  linkedin: string;
  /** One line, shown beside the article. */
  bio: string;
  /** Introduction shown after the article. */
  about: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Used as-is in the browser tab, without the "| Anthem" suffix. */
  metaTitle: string;
  description: string;
  author: BlogAuthor;
  category: string;
  keywords: string[];
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  cover: { src: string; alt: string; width: number; height: number };
  toc: { id: string; label: string }[];
  /** Trusted HTML written in this repo, styled by `.blog-prose` in globals.css. */
  intro: string;
  body: string;
  faqs: { q: string; a: string }[];
  cta: string;
}
