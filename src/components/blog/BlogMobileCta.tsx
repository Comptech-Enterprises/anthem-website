"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const BUTTON = "flex min-h-[46px] flex-1 items-center justify-center rounded-full px-3 font-body text-sm font-semibold";

/** Bar pinned to the bottom while reading, below `xl` only. Hides once the form is in view. */
export default function BlogMobileCta({ formId }: { formId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const form = document.getElementById(formId);
      const beforeForm = !form || form.getBoundingClientRect().top > window.innerHeight;
      setVisible(window.scrollY > 400 && beforeForm);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [formId]);

  return (
    <div
      role="region"
      aria-label="Contact Anthem"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background px-4 pt-3 transition-[transform,visibility] duration-300 motion-reduce:transition-none xl:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[560px] gap-3">
        <a href={`#${formId}`} className={`${BUTTON} bg-accent text-black`}>Get in touch</a>
        <Link href="/our-work" className={`${BUTTON} border border-border text-foreground`}>See our work</Link>
      </div>
    </div>
  );
}
