"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const serviceLinks = [
  { label: "All", href: "/services" },
  { label: "Events & Activations", href: "/events-and-activations" },
  { label: "Retail", href: "/retail" },
  { label: "Amplify", href: "/amplify" },
  { label: "Owned IPs", href: "/our-work#owned-ips" },
];

const links = [
  { label: "Home", href: "/", kind: "route" as const },
  { label: "Services", href: "/services", kind: "dropdown" as const },
  { label: "Our Work", href: "/our-work", kind: "route" as const },
  { label: "Blog", href: "/blog", kind: "route" as const },
  { label: "Careers", href: "/careers", kind: "route" as const },
  { label: "Vendors", href: "/vendors", kind: "route" as const },
  { label: "Contact Us", href: "/contact", kind: "route" as const },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState("");
  const pathname = usePathname();

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape key press
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Close on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`animate-navbar fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border bg-background/90 backdrop-blur-xl shadow-lg shadow-black/20"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main navigation" className="container-x flex min-h-18 items-center justify-between py-2">
        <Link href="/" className="group flex items-center">
          <Image
            src="https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads/logo.webp"
            alt="Anthem — Integrated Creative Marketing Agency"
            title="Anthem Logo"
            width={180}
            height={80}
            sizes="(max-width: 639px) 144px, 180px"
            priority
            className="h-16 w-auto invert sm:h-20"
          />
        </Link>

        {/* desktop */}
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) =>
            l.kind === "dropdown" ? (
              <li key={l.label} className="group/services relative">
                <Link
                  href={l.href}
                  className={`group relative flex cursor-pointer items-center gap-1.5 font-body text-sm transition-colors hover:text-foreground ${
                    pathname === l.href ? "text-foreground" : "text-muted"
                  }`}
                >
                  {l.label}
                  <span className="text-[10px] transition-transform duration-200 group-hover/services:rotate-180">
                    ▾
                  </span>
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                      pathname === l.href ? "w-full" : "w-0 group-hover/services:w-full"
                    }`}
                  />
                </Link>
                <div className="pointer-events-none invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover/services:pointer-events-auto group-hover/services:visible group-hover/services:opacity-100 group-focus-within/services:pointer-events-auto group-focus-within/services:visible group-focus-within/services:opacity-100">
                  <ul className="w-56 rounded-2xl border border-white/10 bg-black/90 p-2 shadow-2xl backdrop-blur-xl">
                    {serviceLinks.map((sl) => (
                      <li key={sl.href}>
                        <Link
                          href={sl.href}
                          className={`block rounded-xl px-3.5 py-2.5 font-body text-sm transition-colors ${
                            pathname === sl.href
                              ? "bg-accent/15 text-accent"
                              : "text-muted hover:bg-white/[0.06] hover:text-foreground"
                          }`}
                        >
                          {sl.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  className="group relative font-body text-sm text-muted transition-colors hover:text-foreground"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>

                {l.label === "Contact Us" && (
                  <span
                    className="absolute right-0 top-full mt-3 whitespace-nowrap pointer-events-none"
                    style={{ animation: "badge-appear 0.4s cubic-bezier(0.22, 1, 0.36, 1) 1.2s both" }}
                  >
                    <span className="absolute -top-[5px] right-4 h-2.5 w-2.5 rotate-45 bg-accent" />
                    <span
                      className="relative block rounded-2xl rounded-tr-sm bg-accent px-3.5 py-1.5 font-hand text-xs text-black font-medium shadow-[0_2px_12px_var(--accent-glow)]"
                      style={{ animation: "badge-bounce 2.5s ease-in-out infinite" }}
                    >
                      Hit us up
                    </span>
                  </span>
                )}
              </li>
            ),
          )}
        </ul>

        {/* mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
        >
          <div className="relative flex h-4 w-5 flex-col justify-between">
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-out origin-center ${
                open ? "translate-y-[7px] rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-all duration-200 ease-out ${
                open ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-out origin-center ${
                open ? "-translate-y-[7px] -rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* mobile menu */}
      <div
        id="mobile-navigation"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden border-t border-border/70 bg-background/95 backdrop-blur-xl ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="container-x flex max-h-[calc(100dvh-6rem)] flex-col divide-y divide-border/30 overflow-y-auto overscroll-contain py-3">
            {links.map((l) => {
              if (l.kind === "dropdown") {
                return (
                  <li key={l.label} className="py-3.5">
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`mb-2 block font-body text-xs uppercase tracking-wider transition-colors ${
                        pathname === l.href
                          ? "font-medium text-accent"
                          : "text-muted-2 hover:text-foreground"
                      }`}
                    >
                      {l.label}
                    </Link>
                    <div className="flex flex-col gap-1 pl-3">
                      {serviceLinks.map((sl) => (
                        <Link
                          key={sl.href}
                          href={sl.href}
                          onClick={() => setOpen(false)}
                          className={`py-2 font-body text-base transition-colors ${
                            pathname === sl.href
                              ? "text-accent font-medium"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          {sl.label}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }
              const href = l.href;
              const isActive = pathname === href;
              return (
                <li key={l.href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 font-body text-base transition-colors ${
                      isActive ? "text-accent font-medium" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <span>{l.label}</span>
                    {l.label === "Contact Us" && (
                      <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-hand text-xs text-accent">
                        Hit us up
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
