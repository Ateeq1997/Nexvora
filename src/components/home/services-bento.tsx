import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Megaphone,
  Palette,
  Search,
  ShoppingCart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type BentoItem = {
  slug: string;
  title: string;
  line: string;
  icon: LucideIcon;
  wide?: boolean;
  visual?: "neural" | "swatches";
};

const ITEMS: BentoItem[] = [
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    line: "Chatbots, agents and automations that save hours every week.",
    icon: Sparkles,
    wide: true,
    visual: "neural",
  },
  {
    slug: "ecommerce",
    title: "Ecommerce",
    line: "Shopify and WooCommerce stores built to sell.",
    icon: ShoppingCart,
  },
  {
    slug: "development",
    title: "Web & Apps",
    line: "Fast websites, web apps and mobile apps.",
    icon: Code2,
  },
  {
    slug: "seo-search",
    title: "SEO & Search",
    line: "Get found on Google, Maps and AI answers.",
    icon: Search,
  },
  {
    slug: "digital-marketing",
    title: "Marketing",
    line: "Ads and social that turn spend into sales.",
    icon: Megaphone,
  },
  {
    slug: "design-creative",
    title: "Design",
    line: "Brands and interfaces people remember.",
    icon: Palette,
    wide: true,
    visual: "swatches",
  },
];

/** Small animated "neural network" for the AI card. SVG + CSS only. */
function NeuralVisual() {
  const nodes = [
    [20, 30], [20, 70], [20, 110],
    [90, 20], [90, 60], [90, 100], [90, 130],
    [160, 50], [160, 100],
  ];
  const links = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
    [3, 7], [4, 7], [4, 8], [5, 8], [6, 8], [5, 7],
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 150"
      className="absolute right-4 bottom-2 hidden h-36 w-44 lg:block"
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="url(#neural-stroke)"
          strokeWidth="1.5"
          className="dash-flow"
          style={{ animationDelay: `${(i % 4) * -0.4}s` }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill="url(#neural-fill)"
          className="node-pulse"
          style={{ animationDelay: `${(i % 5) * 0.35}s` }}
        />
      ))}
      <defs>
        <linearGradient id="neural-stroke" x1="0" x2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#e879f9" />
        </linearGradient>
        <linearGradient id="neural-fill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#c026d3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SwatchVisual() {
  const colors = ["#6d28d9", "#a78bfa", "#c026d3", "#f0abfc", "#120d2b"];
  return (
    <div
      aria-hidden="true"
      className="absolute right-6 bottom-6 hidden gap-2 xl:flex"
    >
      {colors.map((color, i) => (
        <span
          key={color}
          style={{ backgroundColor: color, transitionDelay: `${i * 40}ms` }}
          className="size-10 rounded-xl shadow-[var(--shadow-soft)] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-2"
        />
      ))}
    </div>
  );
}

/** Six compact service cards in a bento grid. */
function ServicesBento() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-balance">Everything you need to grow online</h2>
          <p className="mt-4 text-lg">Pick one service or combine them.</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.slug}
                className={cn("reveal", item.wide && "lg:col-span-2")}
              >
                <Link
                  href={`/services/${item.slug}`}
                  className="group border-border hover:border-accent/30 relative flex h-full flex-col sm:min-h-56 overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-[radial-gradient(circle,rgb(167_139_250/0.35),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-button-start),var(--accent-button-end))] text-white shadow-[0_8px_20px_-8px_rgb(109_40_217/0.55)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-auto pt-5 text-xl sm:pt-10">{item.title}</h3>
                  <p className={cn("mt-2 text-sm", item.wide && "lg:max-w-[55%]")}>
                    {item.line}
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-text-muted group-hover:text-accent absolute top-6 right-6 size-5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  {item.visual === "neural" ? <NeuralVisual /> : null}
                  {item.visual === "swatches" ? <SwatchVisual /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export { ServicesBento };
