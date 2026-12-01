import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";
import { GradientText } from "@/components/ui/gradient-text";

import { AiPromptDemo } from "./ai-prompt-demo";

/** Home hero: one headline, one sentence, two buttons and the AI demo. */
function HomeHero() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      {/* Aurora background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora -top-[20%] -left-[10%] size-[42rem] bg-[radial-gradient(circle,rgb(167_139_250/0.45)_0%,transparent_65%)]" />
        <div
          className="aurora top-[10%] -right-[15%] size-[38rem] bg-[radial-gradient(circle,rgb(240_171_252/0.4)_0%,transparent_65%)]"
          style={{ animationDelay: "-6s", animationDuration: "22s" }}
        />
        <div
          className="aurora bottom-[-30%] left-[25%] size-[36rem] bg-[radial-gradient(circle,rgb(125_211_252/0.3)_0%,transparent_65%)]"
          style={{ animationDelay: "-11s", animationDuration: "26s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(109_40_217/0.16)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_30%,transparent_100%)]" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-14 pb-20 text-center sm:px-6 md:pt-20 md:pb-28 lg:px-8">
        <span className="enter border-accent/20 text-accent inline-flex items-center gap-2 rounded-full border bg-white/70 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
          <Sparkles className="size-3.5" aria-hidden="true" />
          AI-powered digital studio
        </span>

        <h1 className="enter mt-6 max-w-4xl text-balance" style={{ animationDelay: "80ms" }}>
          Websites, stores &amp; AI that{" "}
          <GradientText className="sheen bg-[linear-gradient(120deg,var(--accent)_0%,var(--accent-secondary)_50%,var(--accent)_100%)]">
            grow your business
          </GradientText>
        </h1>
        <p
          className="enter mt-5 max-w-xl text-base text-balance md:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          One senior team to design, build and market everything you need
          online.
        </p>

        <div
          className="enter mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "240ms" }}
        >
          <CTAButton asChild variant="primary" trackingLabel="Home Hero — Start">
            <Link href="/contact">
              Start a project
              <ArrowRight aria-hidden="true" />
            </Link>
          </CTAButton>
          <CTAButton asChild variant="secondary" trackingLabel="Home Hero — Services">
            <Link href="/services">See services</Link>
          </CTAButton>
        </div>

        <div
          className="enter mt-14 flex w-full justify-center md:mt-16"
          style={{ animationDelay: "360ms" }}
        >
          <AiPromptDemo />
        </div>
      </div>
    </section>
  );
}

export { HomeHero };
