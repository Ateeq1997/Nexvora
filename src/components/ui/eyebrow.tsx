import * as React from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"span">;

/** Small pill label that sits above section headings. */
function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      data-slot="eyebrow"
      className={cn(
        "border-accent/15 bg-accent/[0.07] text-accent inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-secondary)_100%)]"
      />
      {children}
    </span>
  );
}

export { Eyebrow };
