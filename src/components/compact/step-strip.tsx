import type { CSSProperties } from "react";

import { CompactSection } from "./compact-section";

type Step = { title: string; description: string };

/** Horizontal process strip joined by a glowing line (stacks on mobile). */
function StepStrip({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <CompactSection eyebrow="Process" title={title}>
      <ol
        className="relative grid gap-4 md:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
        style={{ "--steps": Math.min(steps.length, 5) } as CSSProperties}
      >
        <span
          aria-hidden="true"
          className="absolute top-[1.15rem] right-[6%] left-[6%] hidden h-px bg-[linear-gradient(90deg,transparent,var(--brand),var(--brand-3),transparent)] opacity-60 md:block"
        />
        {steps.map((step, index) => (
          <li key={step.title} className="reveal relative flex flex-col">
            <span className="text-ink relative z-10 flex size-9 items-center justify-center rounded-full bg-[image:var(--grad-brand)] font-mono text-xs font-semibold shadow-[0_0_20px_-4px_var(--brand)]">
              {index + 1}
            </span>
            <h3 className="mt-5 !text-[1.45rem]">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>
    </CompactSection>
  );
}

export { StepStrip };
