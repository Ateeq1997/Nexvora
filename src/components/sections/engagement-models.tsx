import Link from "next/link";
import { CalendarClock, Check, Layers, Users } from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { CTAButton } from "@/components/ui/cta-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const MODELS = [
  {
    icon: Layers,
    name: "Fixed-Scope Project",
    bestFor: "Websites, stores, apps and brand identities",
    description:
      "A clearly defined deliverable with a fixed price and timeline, agreed in writing before work starts.",
    points: [
      "Detailed scope and fixed quote",
      "Milestone-based payments",
      "Weekly progress updates",
      "Post-launch support window",
    ],
    featured: false,
  },
  {
    icon: CalendarClock,
    name: "Monthly Growth Retainer",
    bestFor: "SEO, marketing, maintenance and ongoing improvements",
    description:
      "A dedicated team working on your growth every month, with priorities set together and results reported clearly.",
    points: [
      "Monthly strategy and planning call",
      "Agreed hours or deliverables each month",
      "Performance dashboard and reporting",
      "Flexible plans with no long lock-in",
    ],
    featured: true,
  },
  {
    icon: Users,
    name: "Dedicated Team",
    bestFor: "Product companies and long-term builds",
    description:
      "Developers, designers and specialists who join your team and work to your roadmap, tools and rituals.",
    points: [
      "Hand-picked senior specialists",
      "Scale the team up or down",
      "Works inside your tools and sprints",
      "Single point of accountability",
    ],
    featured: false,
  },
];

function EngagementModels({ className }: { className?: string }) {
  return (
    <Section className={className}>
      <SectionHeading
        eyebrow="Ways to Work With Us"
        title="Flexible engagement models that fit your stage"
        subtitle="Whether you need a one-off launch or a long-term growth partner, you get transparent pricing and a team that is accountable for results."
        align="center"
        className="mx-auto"
      />

      <AnimatedGroup className="mt-14 grid grid-cols-1 gap-8 md:mt-16 lg:grid-cols-3 lg:items-stretch lg:gap-6">
        {MODELS.map((model) => (
          <div
            key={model.name}
            className={cn(
              "relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 md:p-8",
              model.featured
                ? "theme-ink border-transparent bg-[linear-gradient(160deg,#2a1a6b_0%,#120d2b_100%)] shadow-[0_40px_80px_-40px_rgb(109_40_217/0.8)]"
                : "border-border bg-bg-elevated shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)]"
            )}
          >
            {model.featured ? (
              <span className="absolute -top-3 left-7 rounded-full bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] px-3 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            ) : null}
            <span className="bg-accent/10 text-accent flex size-11 items-center justify-center rounded-xl">
              <model.icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-text-primary mt-5 text-xl">{model.name}</h3>
            <p className="text-accent mt-1 text-sm font-medium">
              {model.bestFor}
            </p>
            <p className="mt-4 text-sm">{model.description}</p>
            <ul className="border-border mt-6 flex flex-col gap-3 border-t pt-6">
              {model.points.map((point) => (
                <li
                  key={point}
                  className="text-text-secondary flex items-start gap-2.5 text-sm"
                >
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      model.featured ? "text-accent" : "text-success"
                    )}
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <CTAButton
                asChild
                variant={model.featured ? "light" : "secondary"}
                className="w-full"
                trackingLabel={`Engagement — ${model.name}`}
              >
                <Link href="/contact">Discuss this option</Link>
              </CTAButton>
            </div>
          </div>
        ))}
      </AnimatedGroup>
    </Section>
  );
}

export { EngagementModels };
