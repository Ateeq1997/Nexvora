"use client";

import * as React from "react";

/**
 * One passive pointer listener for the whole site: positions the glow on
 * whichever `.spotlight` card is under the cursor. Cheaper than a listener
 * per card, and does nothing on touch devices.
 */
function SpotlightTracker() {
  React.useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}

export { SpotlightTracker };
