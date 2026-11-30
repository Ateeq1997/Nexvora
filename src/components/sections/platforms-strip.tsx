const PLATFORMS = [
  "Shopify",
  "WordPress",
  "WooCommerce",
  "Next.js",
  "React",
  "Flutter",
  "Google Ads",
  "Meta Ads",
  "OpenAI",
  "Figma",
];

/** Text-only list of the platforms we build on (no third-party logos). */
function PlatformsStrip() {
  return (
    <section
      aria-label="Platforms and technologies we work with"
      className="border-border bg-bg-base border-y"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-8 sm:px-6 lg:flex-row lg:gap-10 lg:px-8">
        <p className="text-text-muted shrink-0 text-xs font-semibold tracking-[0.18em] uppercase">
          Platforms we build on
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:flex-1 lg:justify-between">
          {PLATFORMS.map((platform) => (
            <li
              key={platform}
              className="font-heading text-text-secondary text-base font-semibold tracking-tight md:text-lg"
            >
              {platform}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { PlatformsStrip };
