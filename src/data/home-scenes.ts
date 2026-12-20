import type { ShapeName } from "@/components/field/shapes";

import { serviceCategories } from "./services";

export type SceneAction =
  | { kind: "link"; label: string; href: string }
  | { kind: "apply"; label: string }
  | { kind: "chat"; label: string; message?: string };

export type Scene = {
  id: string;
  /** "split": drawing left, copy right. "center": drawing above, copy below. */
  layout: "split" | "center";
  shape: ShapeName;
  kicker: string;
  /** Upright part of the headline. */
  title: string;
  /** Italic gradient part of the headline (optional). */
  accent?: string;
  /** Large single-name title (service scenes). */
  display?: boolean;
  body?: string;
  /** Small mono line under the body. */
  note?: string;
  ladder?: { title: string; text: string; href: string }[];
  action?: SceneAction;
  /** Final scene: no auto-advance, shows Replay. */
  finale?: boolean;
  /** Seconds on screen. */
  duration?: number;
};

const category = (slug: string) => serviceCategories.find((item) => item.slug === slug)!;

const serviceScene = (slug: string, index: number, shape: ShapeName): Scene => {
  const item = category(slug);
  return {
    id: `service-${slug}`,
    layout: "split",
    shape,
    kicker: `Service ${String(index).padStart(2, "0")} · ${item.tagline}`,
    title: item.title,
    display: true,
    body: item.description,
    note: item.subServices.map((sub) => sub.title).join(" · "),
    action: { kind: "link", label: `Explore ${item.title}`, href: `/services/${item.slug}` },
    duration: 7.5,
  };
};

/** The home page story, in order. One progress segment per scene. */
export const homeScenes: Scene[] = [
  {
    id: "web",
    layout: "split",
    shape: "globe",
    kicker: "The Internet · Every Business Online",
    title: "Every Business",
    accent: "Became A Digital Business.",
    body: "Your website, your online store and where you rank on Google now decide who finds you, and who buys.",
    duration: 7,
  },
  {
    id: "ai",
    layout: "split",
    shape: "chip",
    kicker: "The Shift · Right Now",
    title: "Then AI",
    accent: "Changed The Rules Again.",
    body: "Customers ask chatbots, search with AI and expect answers in seconds, day or night. Most businesses are not ready for it yet.",
    duration: 7,
  },
  {
    id: "studio",
    layout: "center",
    shape: "logo",
    kicker: "MaxNet Labs · Today",
    title: "One Team That Builds",
    accent: "What Comes Next.",
    body: "We design, build and grow websites, online stores and AI systems for ambitious businesses.",
    duration: 7.5,
  },
  serviceScene("development", 1, "code"),
  serviceScene("ecommerce", 2, "cart"),
  serviceScene("ai-solutions", 3, "network"),
  serviceScene("seo-search", 4, "search"),
  serviceScene("digital-marketing", 5, "growth"),
  serviceScene("design-creative", 6, "pen"),
  {
    id: "ways",
    layout: "split",
    shape: "steps",
    kicker: "Three Ways To Work With Us",
    title: "At Whatever Stage",
    accent: "Your Business Is At.",
    ladder: [
      {
        title: "Launch",
        text: "A new website, app or online store, designed and built to convert.",
        href: "/services/development",
      },
      {
        title: "Launch + Grow",
        text: "We build it, then bring the traffic with SEO and marketing.",
        href: "/services/seo-search",
      },
      {
        title: "Growth Partnership",
        text: "An ongoing team for your web, AI and marketing roadmap.",
        href: "/contact",
      },
    ],
    duration: 9,
  },
  {
    id: "assistant",
    layout: "split",
    shape: "chat",
    kicker: "AI Built In",
    title: "Some Problems Need",
    accent: "More Than A Website.",
    body: "We add AI assistants, voice agents and automations to the tools you already use, so your team does more with less. Our own assistant is live on this site.",
    note: "AI chatbots · Voice agents · Workflow automation",
    action: { kind: "chat", label: "Ask Our AI Assistant", message: "What can MaxNet Labs build for my business?" },
    duration: 8,
  },
  {
    id: "finale",
    layout: "split",
    shape: "monogram",
    kicker: "MaxNet Labs · Web, Ecommerce & AI",
    title: "We Help Businesses",
    accent: "Grow With Web And AI.",
    body: "MaxNet Labs builds websites, Shopify and WordPress stores, apps and AI tools, then grows them with SEO and digital marketing. Bring us the problem and we will tell you honestly how we would solve it.",
    note: "Start a project with us",
    action: { kind: "apply", label: "Apply Here" },
    finale: true,
  },
];
