import Image from "next/image";
import Link from "next/link";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { CTAButton } from "@/components/ui/cta-button";
import { Section } from "@/components/ui/section";
import { pagePhotos } from "@/data/photos";
import { cn } from "@/lib/utils";

type FinalCtaSectionProps = {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
};

function FinalCtaSection({
  heading = "Let’s build the next stage of your growth",
  body = "Tell us where you want your business to be in 12 months. We’ll come back with a clear plan, a fixed quote and a realistic timeline, free of charge.",
  primaryLabel = "Get a Free Proposal",
  primaryHref = "/contact",
  secondaryLabel = "Book a Discovery Call",
  secondaryHref = "/contact",
  className,
}: FinalCtaSectionProps = {}) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#3b0f8c_0%,#6d28d9_45%,#be185d_100%)] shadow-[0_40px_80px_-40px_rgb(109_40_217/0.7)]">
        <Image
          src={pagePhotos.ctaBackground.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="-z-10 object-cover opacity-[0.12] mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
        />
        <AnimatedGroup className="flex flex-col items-center gap-5 px-6 py-14 text-center sm:px-12 md:py-20">
          <h2 className="max-w-3xl text-white">{heading}</h2>
          <p className="max-w-xl text-base text-white/85 md:text-lg">{body}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <CTAButton asChild variant="light" trackingLabel={primaryLabel}>
              <Link href={primaryHref}>{primaryLabel}</Link>
            </CTAButton>
            <CTAButton
              asChild
              variant="outlineLight"
              trackingLabel={secondaryLabel}
            >
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </CTAButton>
          </div>
        </AnimatedGroup>
      </div>
    </Section>
  );
}

export { FinalCtaSection };
