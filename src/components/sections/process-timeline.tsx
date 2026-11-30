import { AnimatedGroup } from "@/components/ui/animated-group";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

import { AnimatedConnector } from "./animated-connector";

type ProcessTimelineStep = {
  title: string;
  description: string;
};

type ProcessTimelineProps = {
  eyebrow?: string;
  title: string;
  steps: ProcessTimelineStep[];
  className?: string;
};

function ProcessTimeline({
  eyebrow = "How We Work",
  title,
  steps,
  className,
}: ProcessTimelineProps) {
  return (
    <Section className={cn("bg-bg-surface", className)}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        align="center"
        className="mx-auto"
      />

      {/* Desktop: horizontal row connected by a single line */}
      <div className="relative mt-14 hidden lg:block">
        <div className="absolute top-6 right-[12.5%] left-[12.5%]">
          <AnimatedConnector orientation="horizontal" />
        </div>
        <AnimatedGroup
          className="grid gap-8"
          style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        >
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <span className="flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] font-heading font-bold text-white shadow-[0_10px_24px_-10px_rgb(109_40_217/0.7)] relative z-10 size-12 text-base">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-text-primary mt-5 text-lg">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm">{step.description}</p>
            </div>
          ))}
        </AnimatedGroup>
      </div>

      {/* Mobile / tablet: vertical timeline */}
      <div className="relative mt-10 lg:hidden">
        <div className="absolute top-5 bottom-5 left-[19px]">
          <AnimatedConnector orientation="vertical" />
        </div>
        <AnimatedGroup className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative flex gap-5 pl-0">
              <span className="flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] font-heading font-bold text-white shadow-[0_10px_24px_-10px_rgb(109_40_217/0.7)] relative z-10 size-10 shrink-0 text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="text-text-primary flex min-h-10 items-center text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </Section>
  );
}

export { ProcessTimeline };
