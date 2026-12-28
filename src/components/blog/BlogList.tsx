"use client";

import { useState } from "react";
import BlogRow from "./BlogRow";
import { categories, posts } from "@/data/blog";

export default function BlogList() {
  const [category, setCategory] = useState("All");
  const shown = posts.filter((p) => category === "All" || p.category === category);

  return (
    <section aria-label="All posts" className="mt-24">
      <div role="group" aria-label="Filter by category" className="flex overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={`whitespace-nowrap border-b-2 px-5 py-3 font-body text-base transition-colors ${
              category === c ? "border-accent text-foreground" : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-y-12">
        {shown.map((post) => (
          <BlogRow key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
