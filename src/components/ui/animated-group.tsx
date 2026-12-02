import * as React from "react";

import { cn } from "@/lib/utils";

type AnimatedGroupProps = React.ComponentProps<"div"> & {
  /**
   * "reveal" (default): each child fades up as it scrolls into view.
   * "enter": children fade up once on page load (for above-the-fold heroes).
   */
  mode?: "reveal" | "enter";
};

/**
 * Staggered fade-up for a group of children, done entirely in CSS (see
 * `.animated-group` in globals.css). Content is visible in the server HTML
 * from the first paint: nothing waits for JavaScript, so the hero's Largest
 * Contentful Paint isn't delayed and crawlers that don't run scripts see
 * every word. Reduced-motion visitors get no animation.
 */
function AnimatedGroup({ className, mode = "reveal", ...props }: AnimatedGroupProps) {
  return (
    <div
      data-slot="animated-group"
      className={cn("animated-group", mode === "enter" && "animated-group-enter", className)}
      {...props}
    />
  );
}

export { AnimatedGroup };
