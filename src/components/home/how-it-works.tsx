import { Eyebrow } from "@/components/ui/eyebrow";

const STEPS = [
  {
    title: "Discover",
    text: "A free call to understand your goals, then a fixed quote.",
  },
  {
    title: "Build",
    text: "Senior specialists design and build, with weekly updates.",
  },
  {
    title: "Grow",
    text: "We launch, measure and keep improving what works.",
  },
];

/** Three-step process: glass cards joined by a glowing line. */
function HowItWorks() {
  return (
    <section className="theme-ink bg-bg-base relative overflow-hidden border-y border-white/[0.06] py-24 md:py-32">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="aurora -top-1/2 left-[calc(50%-22rem)] size-[44rem] bg-[radial-gradient(circle,rgb(79_125_255/0.16)_0%,transparent_62%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="reveal mx-auto flex max-w-2xl flex-col items-center text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-5">
            From idea <span className="serif-accent text-gradient">to growth.</span>
          </h2>
          <p className="mt-5 text-lg">Three simple steps. No surprises.</p>
        </div>

        <ol className="relative mt-16 grid gap-5 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute top-[3.25rem] right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,var(--brand),var(--brand-3),transparent)] opacity-60 md:block"
          />
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="reveal glass spotlight relative flex flex-col rounded-3xl p-7"
            >
              <span className="label-mono text-accent">Step 0{index + 1}</span>
              <span
                aria-hidden="true"
                className="bg-brand absolute top-[3.1rem] right-7 size-2 rounded-full shadow-[0_0_14px_var(--brand)]"
              />
              <h3 className="mt-8 text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { HowItWorks };
