import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";

import { AskAiButton } from "./ask-ai-button";
import { ChipRow, type Chip } from "./chip-row";

type CtaBandProps = {
  heading: string;
  accent?: string;
  body?: string;
  related?: Chip[];
};

/** Closing band: one strong line, two actions, optional related-page links. */
function CtaBand({
  heading,
  accent = "Let's build it.",
  body = "Free discovery call. Fixed quote. No obligation.",
  related = [],
}: CtaBandProps) {
  return (
    <section className="px-5 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="reveal glass relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] px-6 py-14 md:px-14 md:py-16">
        <div
          aria-hidden="true"
          className="aurora top-1/2 right-[-12rem] -z-10 size-[34rem] -translate-y-1/2 bg-[radial-gradient(circle,rgb(79_125_255/0.25)_0%,transparent_62%)]"
        />
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.75rem,1rem+2.2vw,2.75rem)]">
              {heading} <span className="serif-accent text-gradient">{accent}</span>
            </h2>
            <p className="mt-4">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CTAButton asChild variant="primary" className="px-7 py-3.5" trackingLabel={`CTA band — ${heading}`}>
              <Link href="/contact">
                Start a project
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </CTAButton>
            <AskAiButton />
          </div>
        </div>
        {related.length ? (
          <ChipRow label="Related" items={related} className="mt-10 border-t border-white/[0.07] pt-8" />
        ) : null}
      </div>
    </section>
  );
}

export { CtaBand };
