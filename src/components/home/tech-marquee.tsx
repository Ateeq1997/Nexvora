const ITEMS = [
  "AI Websites",
  "Shopify Stores",
  "AI Chatbots",
  "WordPress",
  "Web & Mobile Apps",
  "Automation",
  "SEO & AI Search",
  "Paid Ads",
  "Brand Design",
];

/** Endless, CSS-only scrolling strip of what we build. */
function TechMarquee() {
  return (
    <section
      aria-label="What we build"
      className="marquee relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {ITEMS.map((item) => (
              <li
                key={item}
                className="text-text-secondary flex items-center gap-10 pr-10 font-mono text-sm font-medium tracking-[0.18em] whitespace-nowrap uppercase"
              >
                {item}
                <span aria-hidden="true" className="text-accent">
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
