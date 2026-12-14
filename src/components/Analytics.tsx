"use client";

import { useEffect } from "react";

const GA_ID = "G-SF309M7PPP";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

/**
 * Loads Google Analytics only after the first user interaction (or a long
 * timeout), so gtag.js stays off the startup path.
 */
export default function Analytics() {
  useEffect(() => {
    let loaded = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

    const load = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);

      window.dataLayer = window.dataLayer || [];
      function gtag(...args: unknown[]) {
        window.dataLayer.push(args);
      }
      gtag("js", new Date());
      gtag("config", GA_ID);

      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };

    events.forEach((e) =>
      window.addEventListener(e, load, { once: true, passive: true }),
    );
    const timer = setTimeout(load, 8000);

    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);
    };
  }, []);

  return null;
}
