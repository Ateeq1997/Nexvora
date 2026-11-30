import { ProcessTimeline } from "./process-timeline";

const STEPS = [
  {
    title: "Discovery Call",
    description:
      "A free 30-minute call to understand your business, customers, current setup and what success looks like for you.",
  },
  {
    title: "Strategy & Proposal",
    description:
      "Within a few days you receive a clear plan with scope, fixed pricing and a timeline, so you can make an informed decision.",
  },
  {
    title: "Design & Build",
    description:
      "We design, develop and test in focused sprints, with a shared project board and weekly updates you can actually follow.",
  },
  {
    title: "Launch & Scale",
    description:
      "We launch carefully, measure what matters and keep optimizing, so the results get stronger month after month.",
  },
]

type ProcessSectionProps = {
  className?: string;
};

function ProcessSection({ className }: ProcessSectionProps) {
  return (
    <ProcessTimeline
      eyebrow="Our Process"
      title="From first call to measurable results in four clear steps"
      steps={STEPS}
      className={className}
    />
  );
}

export { ProcessSection };
