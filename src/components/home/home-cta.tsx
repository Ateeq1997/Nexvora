import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";

/** Short closing call to action on an animated gradient. */
function HomeCta() {
  return (
    <section className="px-5 pb-20 sm:px-6 md:pb-28 lg:px-8">
      <div className="reveal sheen relative mx-auto flex max-w-5xl flex-col items-center overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#3b0f8c,#6d28d9,#be185d,#6d28d9,#3b0f8c)] px-6 py-16 text-center shadow-[0_40px_80px_-40px_rgb(109_40_217/0.7)] md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.18)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]"
        />
        <h2 className="relative text-white">Have an idea? Let&apos;s build it.</h2>
        <p className="relative mt-4 max-w-md text-white/85">
          Free discovery call. Fixed quote. No obligation.
        </p>
        <CTAButton
          asChild
          variant="light"
          className="relative mt-8"
          trackingLabel="Home CTA — Start"
        >
          <Link href="/contact">
            Start a project
            <ArrowRight aria-hidden="true" />
          </Link>
        </CTAButton>
      </div>
    </section>
  );
}

export { HomeCta };
