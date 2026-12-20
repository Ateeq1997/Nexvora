import * as React from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"span">;

/** Mono uppercase kicker that sits above section headings. */
function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      data-slot="eyebrow"
      className={cn(
        "label-mono text-text-secondary inline-flex w-fit items-center gap-2.5",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Eyebrow };
