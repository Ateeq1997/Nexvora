import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type Chip = { label: string; href?: string };

/** Labelled row of pill chips (tools, deliverables, audiences, links). */
function ChipRow({
  label,
  items,
  className,
}: {
  label: string;
  items: (string | Chip)[];
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5", className)}>
      <p className="label-mono text-text-muted shrink-0 !text-[0.65rem] sm:w-32">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const chip = typeof item === "string" ? { label: item } : item;
          const base =
            "inline-flex items-center gap-1 border border-white/[0.1] px-2.5 py-1.5 font-mono text-[0.62rem] tracking-[0.12em] uppercase";
          return (
            <li key={chip.label}>
              {chip.href ? (
                <Link
                  href={chip.href}
                  className={cn(
                    base,
                    "text-text-primary transition-colors hover:border-[#5ee2ff]/50 hover:text-[#5ee2ff]"
                  )}
                >
                  {chip.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
              ) : (
                <span className={cn(base, "text-text-secondary")}>{chip.label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export { ChipRow, type Chip };
