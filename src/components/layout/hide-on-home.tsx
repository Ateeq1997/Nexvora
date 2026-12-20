"use client";

import { usePathname } from "next/navigation";

/** The home page is a full-screen experience with its own bottom bar. */
function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children;
}

export { HideOnHome };
