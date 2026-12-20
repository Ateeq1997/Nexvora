import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

import { CompactSection } from "./compact-section";

type Feature = {
  title: string;
  description: string;
  href?: string;
  icon?: React.ReactNode;
};

type FeatureGridProps = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  items: Feature[];
  /** Extra rows under the grid (chips, notes). */
  footer?: React.ReactNode;
  className?: string;
};

/** Hairline boxes with outlined serif numerals. Linked boxes get an arrow. */
function FeatureGrid({ eyebrow, title, intro, items, footer, className }: FeatureGridProps) {
  return (
    <CompactSection eyebrow={eyebrow} title={title} intro={intro} className={className}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const body = (
            <>
              <div className="flex items-start justify-between">
                <span className="num-outline">{String(index + 1).padStart(2, "0")}</span>
                {item.href ? (
                  <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">
                    →
                  </span>
                ) : null}
              </div>
              <h3 className="mt-7">{item.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed">{item.description}</p>
            </>
          );
          const card = "group line-box flex h-full flex-col p-6";
          return (
            <li key={item.title} className="reveal">
              {item.href ? (
                <Link href={item.href} className={card}>
                  {body}
                </Link>
              ) : (
                <div className={card}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      {footer ? <div className={cn("reveal mt-10 flex flex-col gap-4")}>{footer}</div> : null}
    </CompactSection>
  );
}

export { FeatureGrid, type Feature };
