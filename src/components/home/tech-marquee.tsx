const PLATFORMS = [
  "Shopify",
  "WordPress",
  "WooCommerce",
  "Next.js",
  "React",
  "Flutter",
  "OpenAI",
  "Google Ads",
  "Meta Ads",
  "Figma",
];

/** Endless, CSS-only scrolling strip of the platforms we build on. */
function TechMarquee() {
  return (
    <section
      aria-label="Platforms we build on"
      className="marquee border-border relative overflow-hidden border-y py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {PLATFORMS.map((platform) => (
              <li
                key={platform}
                className="font-heading text-text-muted flex items-center gap-12 pr-12 text-lg font-semibold tracking-tight whitespace-nowrap"
              >
                {platform}
                <span aria-hidden="true" className="text-accent/40 text-sm">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export { TechMarquee };
