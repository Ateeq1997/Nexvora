import {
  Gem,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Eye,
} from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const VALUES = [
  {
    icon: Gem,
    title: "Craft",
    description:
      "We sweat the details in code, design and copy, because quality is what customers feel.",
  },
  {
    icon: Eye,
    title: "Honesty",
    description:
      "Clear pricing, realistic timelines and straight answers, even when it isn't what you hoped to hear.",
  },
  {
    icon: Handshake,
    title: "Ownership",
    description:
      "We treat your goals as our own and take responsibility for the results we deliver.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We keep learning new platforms, AI tools and search trends so your business stays ahead.",
  },
  {
    icon: ShieldCheck,
    title: "Dependability",
    description:
      "We do what we say, when we say it, and tell you early if anything changes.",
  },
  {
    icon: Target,
    title: "Impact",
    description:
      "Success is measured in leads, sales and time saved, not in hours logged.",
  },
];

type AboutValuesProps = {
  className?: string;
};

function AboutValues({ className }: AboutValuesProps) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <SectionHeading
        eyebrow="Our Values"
        title="The principles behind every project"
        align="center"
        className="mx-auto"
      />

      <AnimatedGroup className="mt-10 md:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VALUES.map((value) => (
          <div key={value.title}>
            <Card className="h-full gap-3 p-6">
              <value.icon className="text-accent size-7" aria-hidden="true" />
              <h3 className="font-heading text-text-primary text-base font-semibold">
                {value.title}
              </h3>
              <p className="text-sm">{value.description}</p>
            </Card>
          </div>
        ))}
      </AnimatedGroup>
    </Section>
  );
}

export { AboutValues };
