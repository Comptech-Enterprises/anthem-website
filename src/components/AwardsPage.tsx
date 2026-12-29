import Image from "next/image";
import Reveal from "./Reveal";
import { awards, type Award } from "@/data/awards";

function AwardCard({ award }: { award: Award }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-white/[0.04] transition-colors hover:border-accent/60">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-accent/25 via-accent/[0.06] to-transparent">
        {award.image ? (
          <Image
            src={award.image.src}
            alt={award.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-20 w-20 text-accent"
            aria-hidden
          >
            <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
            <path d="M7 5.5H4V7a3.5 3.5 0 0 0 3.4 3.5M17 5.5h3V7a3.5 3.5 0 0 1-3.4 3.5" />
            <path d="M12 14v3.5M8.5 20.5h7M9.5 20.5c0-1.7 1-3 2.5-3s2.5 1.3 2.5 3" />
          </svg>
        )}
        {award.year && (
          <span className="absolute left-5 top-5 rounded-full bg-accent px-3 py-1 font-display text-sm font-semibold text-black">
            {award.year}
          </span>
        )}
        {award.sample && (
          <span className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/60 px-3 py-1 font-body text-xs text-white">
            Sample
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h2 className="font-display text-xl font-semibold leading-snug text-foreground">{award.name}</h2>
        {award.title && <p className="mt-2 font-body text-base text-accent">{award.title}</p>}
        {award.project && <p className="mt-2 font-body text-sm text-white/70">{award.project}</p>}
      </div>
    </article>
  );
}

export default function AwardsPage() {
  return (
    <div className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="container-x">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="mb-4 font-hand text-lg text-accent">Recognition</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Our <span className="text-gradient">Awards</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg font-body text-[13px] leading-relaxed text-white/70 lg:text-base">
              Recognition for the events, retail and brand experiences we create.
            </p>
          </div>
        </Reveal>

        <ul className="flex flex-wrap justify-center gap-6">
          {awards.map((award, i) => (
            <li
              key={`${award.name}-${award.title ?? i}`}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <Reveal delay={0.1 * (i % 3)} className="h-full">
                <AwardCard award={award} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
