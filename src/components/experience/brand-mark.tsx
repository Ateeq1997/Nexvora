import { cn } from "@/lib/utils";

/**
 * MaxNet Labs wordmark: geometric uppercase "MAXNET" with a gradient square
 * "node" and a small mono "LABS". Used large on the intro screen.
 */
function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("brand-word", className)} aria-label="MaxNet Labs" role="img">
      <span aria-hidden="true">MAXNET</span>
      <span aria-hidden="true" className="brand-node" />
      <span aria-hidden="true" className="brand-labs">Labs</span>
    </span>
  );
}

/** Compact monogram for the header (like a favicon in the nav). */
function BrandMonogram({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("brand-monogram", className)}>
      M<span className="brand-node" />
    </span>
  );
}

export { BrandMark, BrandMonogram };
