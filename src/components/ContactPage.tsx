"use client";

import { useRef, useState } from "react";
import Reveal from "./Reveal";
import PageFAQ from "./PageFAQ";
import { contactFAQsWithLinks } from "@/data/contact-faqs";

type Status = "idle" | "submitting" | "success" | "error";

const ZOHO_ACTION = "https://crm.zoho.in/crm/WebToLeadForm";
const ZOHO_XNQSJSDP =
  "d9ddfb2c95414f25515752ab245967c6c0ca43ca6bca131757c50bbc13d7b9a7";
const ZOHO_XMIWTLD =
  "482c44dfdb88df2d950b50a0ccc1c0f528c6789209fc73ec2e7ea85e8936234f08487edb3aaa4737b303b060f8874d34";

const fieldClass =
  "w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3.5 font-body text-foreground placeholder:text-white/40 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

const stats = [
  { value: "500+", label: "Events Delivered" },
  { value: "30+", label: "Cities Covered" },
  { value: "200+", label: "Brands Served" },
];

const testimonials = [
  {
    category: "Radico Khaitan — Retail & Brand Experiences",
    quote:
      "Anthem has been a valuable partner in bringing our retail vision to life. Their ability to understand the brand, translate ideas into engaging consumer experiences and execute with attention to detail has made them a dependable partner. They bring together creativity and on-ground understanding to deliver work that connects with consumers.",
    name: "Abhishek Khaitan",
    role: "Managing Director, Radico Khaitan",
  },
  {
    category: "BCG — Corporate Events & Annual Offsite",
    quote:
      "Anthem has been a trusted partner for our annual offsites and leadership gatherings. They understand the nuances of corporate events and what it takes to bring together senior leadership, manage multiple stakeholders and create an experience that is both seamless and engaging. Their attention to detail, proactive approach and ability to anticipate requirements make them a team we enjoy working with.",
    name: "Ankush Wadhera",
    role: "Managing Director & Partner, Boston Consulting Group",
  },
  {
    category: "Automotive Brand — Brand Activations",
    quote:
      "Anthem brings a strong understanding of how to translate a brand's identity into experiences that resonate with its audience. From the initial creative thinking to the final execution, the team brings energy, fresh perspectives and a strong sense of ownership. They understand the importance of getting every detail right when representing a brand.",
    name: "Chief Marketing Officer / Head of Marketing",
    role: "Automotive Brand",
  },
  {
    category: "ARKS — Store Launch",
    quote:
      "The launch of our ARKS flagship store was an important milestone for the brand, and Anthem did an exceptional job of bringing it to life. From managing the guest experience and celebrity engagement to coordinating the many moving parts on the ground, the team ensured everything came together seamlessly. Their ability to manage complexity while maintaining the quality of the experience made the entire execution feel effortless.",
    name: "Ranbir Kapoor",
    role: "Actor",
  },
  {
    category: "Smartphone Brand — Product Launch",
    quote:
      "Anthem understands how to create experiences that bring a product closer to its audience. Their team combines creative thinking with a strong understanding of consumer behaviour, ensuring that every interaction has a purpose. We appreciate their collaborative approach, attention to detail and ability to translate brand objectives into engaging experiences.",
    name: "Chief Marketing Officer / Head of Brand Marketing",
    role: "Smartphone Brand",
  },
  {
    category: "Diageo India — Integrated Brand Experiences & Campaigns",
    quote:
      "Over the years, Anthem has been a valuable creative and execution partner across several of our brands and initiatives. From large-scale brand experiences and cultural platforms to creator-led campaigns and digital storytelling, the team consistently brings fresh thinking and a strong understanding of our objectives. Their ability to take an idea from concept to execution, while navigating the many complexities of each project, makes them a trusted partner.",
    name: "Head of Luxury & Reserve Channel Marketing & Advocacy",
    role: "Diageo India",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4 text-accent"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const submittedRef = useRef(false);

  function handleSubmit() {
    submittedRef.current = true;
    setStatus("submitting");
  }

  function handleIframeLoad() {
    if (!submittedRef.current) return;
    submittedRef.current = false;
    setStatus("success");
  }

  return (
    <>
    <div className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="container-x">
        {/* Header */}
        <Reveal>
          <div className="mb-16 text-center">
            <p className="mb-4 font-hand text-lg text-accent">Get In Touch</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg font-body text-[13px] leading-relaxed text-white/70 lg:text-base">
              Reach out to us, and our team will get back to you promptly.
            </p>
          </div>
        </Reveal>

        {/* Two-column layout */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left — Scrolling Testimonials + Stats */}
          <div className="flex flex-col gap-5 lg:h-full">
            <Reveal delay={0.1} className="flex flex-col lg:flex-1">
              <div className="relative h-[460px] overflow-hidden rounded-3xl lg:h-auto lg:flex-1 lg:min-h-[380px]">
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, transparent, black 7%, black 93%, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent, black 7%, black 93%, transparent)",
                  }}
                >
                  <div
                    className="animate-marquee-vertical flex flex-col gap-3 p-4 hover:[animation-play-state:paused] lg:gap-5 lg:p-6"
                    style={{ animationDuration: "55s" }}
                  >
                    {[...testimonials, ...testimonials].map((t, i) => (
                      <div
                        key={`${t.category}-${i}`}
                        className="shrink-0 rounded-2xl border border-white/[0.1] bg-white/[0.06] p-4 lg:p-6"
                      >
                        <div className="mb-2 flex items-center justify-between gap-3 lg:mb-3">
                          <Stars />
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-6 w-6 shrink-0 text-accent/30"
                            aria-hidden="true"
                          >
                            <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                          </svg>
                        </div>

                        <p className="mb-1.5 font-display text-[11px] font-semibold tracking-wide text-accent lg:mb-2.5 lg:text-xs">
                          {t.category}
                        </p>

                        <blockquote className="mb-3 font-body text-[13px] leading-snug text-white/80 lg:mb-5 lg:text-[15px] lg:leading-relaxed">
                          &ldquo;{t.quote}&rdquo;
                        </blockquote>

                        <div className="border-t border-white/[0.08] pt-3 lg:pt-4">
                          <p className="font-display text-[13px] font-semibold text-foreground lg:text-sm">
                            {t.name}
                          </p>
                          <p className="mt-0.5 font-body text-[11px] text-white/50 lg:text-xs">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2.5 lg:gap-4">
              {stats.map((s) => (
                <Reveal key={s.label} delay={0.3} className="h-full">
                  <div className="h-full rounded-2xl border border-white/[0.1] bg-white/[0.04] p-3 text-center backdrop-blur-sm lg:p-5">
                    <p className="font-display text-lg font-bold text-accent sm:text-2xl">
                      {s.value}
                    </p>
                    <p className="mt-1 font-body text-[11px] leading-tight text-white/50 lg:text-xs">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — Contact form */}
          <Reveal delay={0.2} className="lg:h-full">
            <div className="flex h-full flex-col justify-center rounded-3xl border border-white/[0.1] bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:p-10">
              <iframe
                title="zoho-target"
                name="zoho_target_contact"
                onLoad={handleIframeLoad}
                className="hidden"
                aria-hidden
              />

              {/* Contact info */}
              <div className="mb-8 flex flex-wrap items-center gap-6">
                <a
                  href="mailto:info@theanthem.in"
                  className="flex items-center gap-2 font-body text-[13px] text-white/60 lg:text-sm transition-colors hover:text-accent"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-accent" aria-hidden>
                    <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
                    <path d="M19 8.839l-7.616 3.808a2.75 2.75 0 01-2.768 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
                  </svg>
                  info@theanthem.in
                </a>
                <a
                  href="tel:+919873237041"
                  className="flex items-center gap-2 font-body text-[13px] text-white/60 lg:text-sm transition-colors hover:text-accent"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-accent" aria-hidden>
                    <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd" />
                  </svg>
                  +91 98732 37041
                </a>
              </div>

              {status === "success" ? (
                <div
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                  style={{
                    animation:
                      "reveal-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
                  }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent">
                    ✓
                  </div>
                  <h3 className="font-display text-2xl font-semibold">
                    Message received
                  </h3>
                  <p className="max-w-sm font-body text-muted">
                    Thanks for reaching out. Our team will review your message
                    and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 font-body text-sm text-accent underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  id="enquiry-form"
                  action={ZOHO_ACTION}
                  method="POST"
                  target="zoho_target_contact"
                  acceptCharset="UTF-8"
                  onSubmit={handleSubmit}
                  className="grid gap-5"
                >
                  <input type="hidden" name="xnQsjsdp" value={ZOHO_XNQSJSDP} />
                  <input type="hidden" name="xmIwtLD" value={ZOHO_XMIWTLD} />
                  <input type="hidden" name="actionType" value="TGVhZHM=" />
                  <input type="hidden" name="returnURL" value="null" />
                  <input type="hidden" name="zc_gad" value="" />
                  <input
                    type="hidden"
                    name="Lead Source"
                    value="Anthem Website - Contact Page"
                  />
                  <input
                    type="hidden"
                    name="Lead Status"
                    value="Not Contacted"
                  />
                  <input type="hidden" name="LEADCF1" value="Anthem" />
                  <input
                    type="hidden"
                    name="Lead Owner"
                    value="nikita@theanthem.in"
                  />
                  <input
                    type="text"
                    name="aG9uZXlwb3Q"
                    defaultValue=""
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden
                  />

                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[13px] text-white/60 lg:text-sm">
                      Name <span className="text-red-500">*</span>
                    </span>
                    <input
                      name="Last Name"
                      required
                      maxLength={80}
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[13px] text-white/60 lg:text-sm">
                      Email <span className="text-red-500">*</span>
                    </span>
                    <input
                      name="Email"
                      type="email"
                      required
                      maxLength={100}
                      placeholder="your@email.com"
                      className={fieldClass}
                    />
                  </label>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-2">
                      <span className="font-body text-[13px] text-white/60 lg:text-sm">
                        Company
                      </span>
                      <input
                        name="Company"
                        maxLength={200}
                        placeholder="Company name"
                        className={fieldClass}
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-body text-[13px] text-white/60 lg:text-sm">
                        Phone <span className="text-red-500">*</span>
                      </span>
                      <input
                        name="Mobile"
                        type="tel"
                        required
                        maxLength={30}
                        placeholder="+91 ..."
                        className={fieldClass}
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[13px] text-white/60 lg:text-sm">
                      How can we help? <span className="text-red-500">*</span>
                    </span>
                    <textarea
                      name="Description"
                      rows={5}
                      required
                      placeholder="Tell us about your project or event..."
                      className={fieldClass}
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 font-display text-[13px] font-semibold text-white transition-all lg:text-sm hover:bg-accent/90 hover:shadow-[0_0_30px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <span aria-hidden="true" className="text-lg">
                          &rarr;
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
    <PageFAQ faqs={contactFAQsWithLinks} compact />
    </>
  );
}
