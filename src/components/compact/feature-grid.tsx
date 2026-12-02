import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

/** Numbered glass cards with a cursor spotlight. Linked cards get an arrow. */
function FeatureGrid({ eyebrow, title, intro, items, footer, className }: FeatureGridProps) {
  return (
    <CompactSection eyebrow={eyebrow} title={title} intro={intro} className={className}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const body = (
            <>
              <div className="flex items-center justify-between">
                {item.icon ? (
                  <span className="bg-tile text-tile-fg flex size-10 items-center justify-center rounded-xl ring-1 ring-white/10 [&_svg]:size-5">
                    {item.icon}
                  </span>
                ) : (
                  <span className="label-mono text-accent">{String(index + 1).padStart(2, "0")}</span>
                )}
                {item.href ? (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-text-muted group-hover:text-accent size-4 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                ) : item.icon ? (
                  <span className="label-mono text-text-muted !text-[0.6rem]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-6 text-lg leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
            </>
          );
          const card =
            "group glass spotlight flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20";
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
