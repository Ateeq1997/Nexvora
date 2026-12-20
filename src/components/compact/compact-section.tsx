import * as React from "react";

import { cn } from "@/lib/utils";

type CompactSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
};

/**
 * Editorial section for inner pages: hairline rule on top, mono kicker,
 * serif headline, then content. Fades up on scroll (CSS only).
 */
function CompactSection({ id, eyebrow, title, intro, align = "left", className, children }: CompactSectionProps) {
  const centered = align === "center";
  return (
    <section id={id} className={cn("relative scroll-mt-24", className)}>
      <div className="page-col">
        <div className="border-t border-white/[0.09] py-14 md:py-20">
          {eyebrow || title ? (
            <div className={cn("reveal mb-10 flex max-w-2xl flex-col gap-4", centered && "mx-auto items-center text-center")}>
              {eyebrow ? <p className="label-mono text-text-secondary">{eyebrow}</p> : null}
              {title ? <h2 className="display-2 !text-[clamp(2rem,1.2rem+2.4vw,3.4rem)]">{title}</h2> : null}
              {intro ? <p className="text-base md:text-lg">{intro}</p> : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export { CompactSection };
