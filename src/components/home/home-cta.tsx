import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";

import { HeroOrb } from "./hero-orb";

/** Closing call to action: big statement over a glowing AI core. */
function HomeCta() {
  return (
    <section className="px-5 pb-24 sm:px-6 md:pb-32 lg:px-8">
      <div className="reveal glass relative mx-auto flex max-w-6xl flex-col items-center overflow-hidden rounded-[2.5rem] px-6 py-20 text-center md:py-28">
        <HeroOrb id="cta-orb" className="pointer-events-none absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 opacity-35 md:size-[44rem]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(5_7_13/0.2),rgb(5_7_13/0.85)_70%)]"
        />

        <p className="label-mono text-accent relative">Let&apos;s talk</p>
        <h2 className="relative mt-5 max-w-3xl">
          Have an idea?{" "}
          <span className="serif-accent text-gradient">Let&apos;s build it.</span>
        </h2>
        <p className="relative mt-5 max-w-md text-lg">
          Free discovery call. Fixed quote. No obligation.
        </p>
        <CTAButton
          asChild
          variant="primary"
          className="relative mt-9 px-7 py-3.5"
          trackingLabel="Home CTA — Start"
        >
          <Link href="/contact">
            Start a project
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </CTAButton>
      </div>
    </section>
  );
}

export { HomeCta };
