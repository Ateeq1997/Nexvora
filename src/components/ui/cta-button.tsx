"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// Uses a plain `outline` (not `ring`/`box-shadow`) for the focus indicator:
// the primary variant's `shadow-[...]` trick for the hover glow transition
// sets `box-shadow` as a literal value that silently overrides a
// box-shadow-based ring, so `outline` is the only mechanism guaranteed not
// to collide with it.
const ctaButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] text-white shadow-[0_8px_20px_-8px_rgb(109_40_217/0.55)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-10px_rgb(109_40_217/0.6)] hover:brightness-110",
        secondary:
          "border border-border bg-bg-elevated text-text-primary shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent",
        light:
          "bg-white text-[#120d2b] shadow-[0_8px_24px_-10px_rgb(0_0_0/0.4)] hover:-translate-y-0.5 hover:bg-white/90",
        outlineLight:
          "border border-white/40 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

type CTAButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof ctaButtonVariants> & {
    asChild?: boolean;
    /** When set, fires a `cta_click` GA4 event with this label on click. */
    trackingLabel?: string;
  };

function CTAButton({
  className,
  variant = "primary",
  asChild = false,
  trackingLabel,
  onClick,
  ...props
}: CTAButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (trackingLabel) {
      trackEvent("cta_click", { label: trackingLabel });
    }
    onClick?.(event);
  };

  return (
    <Comp
      data-slot="cta-button"
      data-variant={variant}
      className={cn(ctaButtonVariants({ variant, className }))}
      onClick={handleClick}
      {...props}
    />
  );
}

export { CTAButton, ctaButtonVariants };
