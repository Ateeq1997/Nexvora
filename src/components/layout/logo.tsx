import Link from "next/link";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/** Brand lockup: gradient monogram + wordmark. Swap the initial when the name changes. */
function Logo({ className }: { className?: string }) {
  const [firstWord, ...rest] = siteConfig.name.split(" ");

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden="true"
        className="font-heading flex size-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] text-base font-bold text-white shadow-[0_8px_20px_-8px_rgb(109_40_217/0.6)] transition-transform duration-300 group-hover:rotate-[-6deg]"
      >
        {siteConfig.name.charAt(0)}
      </span>
      <span className="font-heading text-text-primary text-lg leading-none font-bold tracking-tight">
        {firstWord}
        {rest.length ? (
          <span className="text-text-secondary font-medium"> {rest.join(" ")}</span>
        ) : null}
      </span>
    </Link>
  );
}

export { Logo };
