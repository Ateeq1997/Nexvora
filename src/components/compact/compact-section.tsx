import * as React from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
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
 * Tighter section shell for inner pages: less padding, smaller H2, one
 * optional intro line. Content fades up on scroll (CSS only).
 */
function CompactSection({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  children,
}: CompactSectionProps) {
  const centered = align === "center";
  return (
    <section id={id} className={cn("relative py-14 md:py-20", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {eyebrow || title ? (
          <div
            className={cn(
              "reveal mb-10 flex max-w-2xl flex-col gap-4 md:mb-12",
              centered && "mx-auto items-center text-center"
            )}
          >
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {title ? (
              <h2 className="text-[clamp(1.75rem,1rem+2.2vw,2.75rem)]">{title}</h2>
            ) : null}
            {intro ? <p className="text-base md:text-lg">{intro}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export { CompactSection };
