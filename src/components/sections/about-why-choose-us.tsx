import { Compass, LifeBuoy, Users, Wrench } from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    icon: Wrench,
    title: "Built Around Your Business",
    description:
      "We don't push packages. Every project begins with a discovery session where we learn about your customers, margins, systems and goals. Then we recommend the platform, scope and channels that make sense for you, even if that means a smaller project than you expected.",
  },
  {
    icon: Users,
    title: "Specialists, Not Generalists",
    description:
      "Shopify work is done by Shopify developers, SEO by SEO strategists and ads by performance marketers. You get specialist depth in every discipline, coordinated by one project lead who knows your business and acts as your single point of contact.",
  },
  {
    icon: Compass,
    title: "Decisions Backed by Data",
    description:
      "We set up proper analytics from day one and base our recommendations on what your numbers actually show. You get regular reports in plain language that explain what changed, why it matters and what we're doing next.",
  },
  {
    icon: LifeBuoy,
    title: "With You After Launch",
    description:
      "Websites, stores and campaigns need care to keep performing. Our maintenance and growth plans keep everything secure, fast and improving, so your investment keeps paying off rather than slowly going out of date.",
  },
];

type AboutWhyChooseUsProps = {
  className?: string;
};

function AboutWhyChooseUs({ className }: AboutWhyChooseUsProps) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <SectionHeading
        eyebrow="Why Choose Us"
        title="What working with us feels like"
        align="center"
        className="mx-auto"
      />

      <AnimatedGroup className="mt-10 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PILLARS.map((pillar) => (
          <div key={pillar.title}>
            <Card className="h-full gap-3 p-6 md:p-8">
              <pillar.icon className="text-accent size-8" aria-hidden="true" />
              <h3 className="font-heading text-text-primary mt-1 text-lg font-semibold">
                {pillar.title}
              </h3>
              <p className="text-base">{pillar.description}</p>
            </Card>
          </div>
        ))}
      </AnimatedGroup>
    </Section>
  );
}

export { AboutWhyChooseUs };
