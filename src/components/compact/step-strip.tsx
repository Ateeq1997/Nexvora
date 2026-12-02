import type { CSSProperties } from "react";

import { CompactSection } from "./compact-section";

type Step = { title: string; description: string };

/** Horizontal process strip joined by a glowing line (stacks on mobile). */
function StepStrip({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <CompactSection eyebrow="Process" title={title} className="theme-ink bg-bg-base border-y border-white/[0.06]">
      <ol
        className="relative grid gap-4 md:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
        style={{ "--steps": Math.min(steps.length, 5) } as CSSProperties}
      >
        <span
          aria-hidden="true"
          className="absolute top-[1.15rem] right-[8%] left-[8%] hidden h-px bg-[linear-gradient(90deg,transparent,var(--brand),var(--brand-3),transparent)] opacity-60 md:block"
        />
        {steps.map((step, index) => (
          <li key={step.title} className="reveal relative flex flex-col">
            <span className="font-heading text-ink relative z-10 flex size-9 items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-sm font-bold shadow-[0_0_20px_-4px_var(--brand)]">
              {index + 1}
            </span>
            <h3 className="mt-5 text-base">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>
    </CompactSection>
  );
}

export { StepStrip };
