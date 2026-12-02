import * as React from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"span">;

/** Small pill label that sits above section headings. */
function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      data-slot="eyebrow"
      className={cn(
        "label-mono text-accent inline-flex w-fit items-center gap-2.5",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="bg-accent size-1.5 rotate-45 shadow-[0_0_10px_var(--brand)]"
      />
      {children}
    </span>
  );
}

export { Eyebrow };
