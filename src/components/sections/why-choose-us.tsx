import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardCheck, HeartHandshake, TrendingUp } from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Card } from "@/components/ui/card";
import { CTAButton } from "@/components/ui/cta-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/data/site";

export const WHY_CHOOSE_US_VALUES = [
  {
    icon: TrendingUp,
    title: "Revenue-First Thinking",
    description:
      "Every page, feature and campaign is judged by what it does for your leads, sales and margins, not by how it looks in a slide deck.",
  },
  {
    icon: BadgeCheck,
    title: "Senior Specialists",
    description:
      "You work directly with experienced developers, designers and marketers. Your project is never handed to juniors after the sales call.",
  },
  {
    icon: ClipboardCheck,
    title: "Fixed Quotes, Clear Timelines",
    description:
      "You get a detailed proposal before any work starts, weekly progress updates while we build, and no surprise invoices.",
  },
  {
    icon: HeartHandshake,
    title: "Partners After Launch",
    description:
      "Maintenance, optimization and growth support keep your results improving month after month, long after go-live.",
  },
];

function WhyChooseUs() {
  return (
    <Section className="bg-bg-base">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <AnimatedGroup className="flex flex-col items-start gap-5">
          <Eyebrow>Why {siteConfig.name}</Eyebrow>
          <h2>One accountable team for everything you build and grow online</h2>
          <p className="text-lg">
            Most businesses juggle a web developer, a marketing agency and a
            freelancer for everything else, and nobody owns the results. We
            bring strategy, design, development and marketing under one roof,
            so decisions are joined up and accountability is clear.
          </p>
          <CTAButton asChild variant="secondary" className="mt-1">
            <Link href="/about">
              How we work
              <ArrowRight aria-hidden="true" />
            </Link>
          </CTAButton>
        </AnimatedGroup>

        <AnimatedGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {WHY_CHOOSE_US_VALUES.map((value, index) => (
            <div key={value.title} className={index % 2 === 1 ? "sm:translate-y-8" : undefined}>
              <Card className="h-full gap-3 p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] text-white shadow-[0_8px_20px_-8px_rgb(109_40_217/0.55)]">
                  <value.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-text-primary mt-2 text-lg">{value.title}</h3>
                <p className="text-sm">{value.description}</p>
              </Card>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </Section>
  );
}

export { WhyChooseUs };
