import Reveal from "./Reveal";
import VendorForm from "./VendorForm";

const steps = [
  {
    title: "Share your details",
    text: "Tell us who you are, what you offer and where you work.",
  },
  {
    title: "We review your profile",
    text: "Our team looks at your services and past work.",
  },
  {
    title: "We get in touch",
    text: "When a project needs what you do, we contact you directly.",
  },
];

export default function VendorPage() {
  return (
    <div className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="container-x">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="mb-4 font-hand text-lg text-accent">Partner With Anthem</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Introduce <span className="text-gradient">Your Services</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg font-body text-[13px] leading-relaxed text-white/70 lg:text-base">
              Do you supply services for events, retail or brand experiences? Add your details and join our vendor list.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal delay={0.1} className="order-2 min-w-0 lg:order-1">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-2xl font-semibold text-foreground">How it works</h2>
              <ol className="mt-6 grid gap-4">
                {steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-white/[0.1] bg-white/[0.06] p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 font-display text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 font-body text-sm leading-relaxed text-white/70">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="order-1 min-w-0 lg:order-2">
            <div className="rounded-3xl border border-white/[0.1] bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:p-10">
              <VendorForm />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
