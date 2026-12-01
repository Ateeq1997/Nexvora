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

/** Three-step process on a dark, glowing band. */
function HowItWorks() {
  return (
    <section className="theme-ink bg-bg-base relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="aurora -top-1/2 left-[calc(50%-22rem)] size-[44rem] bg-[radial-gradient(circle,rgb(139_92_246/0.35)_0%,transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-balance">From idea to growth in 3 steps</h2>
          <p className="mt-4 text-lg">Simple, transparent and fast.</p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <span
            aria-hidden="true"
            className="sheen absolute top-7 right-[16%] left-[16%] hidden h-px bg-[linear-gradient(90deg,transparent,#c4b5fd,#f0abfc,#c4b5fd,transparent)] md:block"
          />
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="reveal relative flex flex-col items-center text-center"
            >
              <span className="font-heading relative flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-[#1a1438] text-lg font-bold text-white shadow-[0_0_40px_-6px_rgb(167_139_250/0.7)]">
                0{index + 1}
              </span>
              <h3 className="mt-6">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { HowItWorks };
