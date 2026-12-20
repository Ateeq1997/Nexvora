"use client";

import { openApply } from "@/lib/experience-store";
import { cn } from "@/lib/utils";

/** Primary glowing button that opens the Apply questionnaire. */
function ApplyButton({ label = "Apply To Work With Us", className }: { label?: string; className?: string }) {
  return (
    <button type="button" onClick={openApply} className={cn("btn-glow", className)}>
      {label}
      <span aria-hidden="true">→</span>
    </button>
  );
}

export { ApplyButton };
