"use client";

import * as React from "react";

import { pushField } from "@/lib/field-store";
import { cn } from "@/lib/utils";

import type { ShapeName } from "./shapes";

/** Ask the particle field to draw `shape` inside `ref`'s box while mounted. */
export function useFieldShape(shape: ShapeName | null, ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    if (!shape || !ref.current) return;
    return pushField({ shape, el: ref.current });
  }, [shape, ref]);
}

/**
 * An empty, decorative box that the particle field draws a shape into
 * (e.g. the right-hand side of an inner-page hero).
 */
function FieldAnchor({ shape, className }: { shape: ShapeName; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  useFieldShape(shape, ref);
  return <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)} />;
}

export { FieldAnchor };
