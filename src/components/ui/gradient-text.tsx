import * as React from "react";

import { cn } from "@/lib/utils";

type GradientTextProps = React.ComponentProps<"span">;

function GradientText({ className, ...props }: GradientTextProps) {
  return (
    <span
      data-slot="gradient-text"
      className={cn(
        "text-gradient",
        className
      )}
      {...props}
    />
  );
}

export { GradientText };
