"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { BlogPost } from "@/data/blog/types";

/** Table of contents. Highlights the section being read; collapsed behind a button below `xl`. */
export default function BlogToc({ toc }: { toc: BlogPost["toc"] }) {
  const [active, setActive] = useState(toc[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      let current = toc[0]?.id;
      for (const { id } of toc) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      // Short closing sections cannot scroll up to the header, so the page end counts as the last one.
      const { scrollHeight } = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) current = toc[toc.length - 1]?.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [toc]);

  return (
    <nav aria-label="Table of contents" className="xl:sticky xl:top-32 xl:max-h-[calc(100vh-9rem)] xl:overflow-y-auto">
      <p className="hidden font-body text-xs font-bold uppercase tracking-[0.14em] xl:block">Table of contents</p>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="blog-toc-list"
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-left font-body text-[15px] font-semibold xl:hidden"
      >
        Table of contents
        <span className="ml-auto text-xs font-medium text-muted">{toc.length} sections</span>
        <span aria-hidden className={`text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <ul id="blog-toc-list" className={`mt-3 border-l border-border xl:mt-4 xl:block ${open ? "block" : "hidden"}`}>
        {toc.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              // Close the list before SmoothScroll measures where the section is.
              onClick={() => flushSync(() => setOpen(false))}
              aria-current={active === id ? "true" : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-4 font-body text-[13.5px] leading-snug transition-colors ${
                active === id
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
