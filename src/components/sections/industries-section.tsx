import {
  Building2,
  GraduationCap,
  HeartPulse,
  Home,
  Rocket,
  ShoppingBag,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const INDUSTRIES = [
  {
    icon: ShoppingBag,
    title: "Ecommerce & Retail",
    description:
      "Shopify and WooCommerce stores, product SEO and paid social that turn browsers into repeat buyers.",
  },
  {
    icon: Rocket,
    title: "SaaS & Startups",
    description:
      "MVPs, web apps and launch marketing for founders who need to move fast without cutting corners.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Clinics",
    description:
      "Patient-friendly websites, online booking and local SEO that make it easy to choose your practice.",
  },
  {
    icon: Home,
    title: "Real Estate",
    description:
      "Property listing platforms, lead capture and targeted campaigns that keep your pipeline full.",
  },
  {
    icon: Building2,
    title: "Professional Services",
    description:
      "Credible, conversion-focused websites for law, finance and consulting firms that win high-value clients.",
  },
  {
    icon: Wrench,
    title: "Trades & Local Services",
    description:
      "Google Business Profile, local landing pages and quote forms that make your phone ring.",
  },
  {
    icon: GraduationCap,
    title: "Education & Training",
    description:
      "Course platforms, enrolment journeys and content marketing that grow student numbers.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Food",
    description:
      "Online ordering, reservations and social content that fill tables and drive direct orders.",
  },
];

function IndustriesSection({ className }: { className?: string }) {
  return (
    <Section className={className}>
      <SectionHeading
        eyebrow="Industries We Serve"
        title="Digital growth built around how your industry buys"
        subtitle="Every sector has its own buying journey. We adapt our design, development and marketing to the way your customers actually research, compare and decide."
        align="center"
        className="mx-auto"
      />

      <AnimatedGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-5">
        {INDUSTRIES.map((industry) => (
          <div
            key={industry.title}
            className="group border-border bg-bg-elevated hover:border-accent/30 relative h-full overflow-hidden rounded-2xl border p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[linear-gradient(90deg,var(--accent)_0%,var(--accent-secondary)_100%)] transition-transform duration-300 group-hover:scale-x-100"
            />
            <span className="bg-accent/[0.08] text-accent flex size-11 items-center justify-center rounded-xl">
              <industry.icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-text-primary mt-4 text-lg">{industry.title}</h3>
            <p className="mt-2 text-sm">{industry.description}</p>
          </div>
        ))}
      </AnimatedGroup>
    </Section>
  );
}

export { IndustriesSection };
