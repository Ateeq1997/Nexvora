import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";

import { HeroAsk } from "./hero-ask";
import { HeroOrb } from "./hero-orb";

/** Home hero: oversized headline, one sentence, two buttons and the AI orb. */
function HomeHero() {
  return (
    <section className="relative isolate -mt-16 overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,#000_30%,transparent_100%)]" />
        <div className="aurora top-[10%] right-[-12rem] size-[46rem] bg-[radial-gradient(circle,rgb(79_125_255/0.22)_0%,transparent_62%)]" />
        <div className="aurora bottom-[-20rem] left-[-14rem] size-[36rem] bg-[radial-gradient(circle,rgb(155_107_255/0.14)_0%,transparent_62%)] [animation-delay:-6s]" />
      </div>

      <HeroOrb className="pointer-events-none absolute top-24 right-[-9rem] -z-10 size-[26rem] opacity-50 sm:right-[-6rem] sm:size-[32rem] lg:top-1/2 lg:right-[-2rem] lg:size-[40rem] lg:-translate-y-1/2 lg:opacity-100 xl:right-[2%]" />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-5 pt-16 pb-20 sm:px-6 md:pb-24 lg:min-h-[calc(100svh-5rem)] lg:px-8">
        <p className="enter label-mono text-accent flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-accent size-1.5 rotate-45 shadow-[0_0_10px_var(--brand)]"
          />
          AI-powered digital studio
        </p>

        <h1
          className="enter mt-6 max-w-4xl"
          style={{ animationDelay: "80ms" }}
        >
          <span className="block">Websites, stores</span>
          <span className="block">
            &amp; AI <span className="text-outline">that grow</span>
          </span>
          <span className="block">
            <span className="text-outline">your </span>
            <span className="serif-accent text-gradient">business.</span>
          </span>
        </h1>
        <p
          className="enter mt-7 max-w-lg text-base md:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          One senior team to design, build and market everything your
          business needs online, with AI built in from day one.
        </p>

        <div className="enter mt-9" style={{ animationDelay: "240ms" }}>
          <HeroAsk />
        </div>

        <div
          className="enter mt-8 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "320ms" }}
        >
          <CTAButton asChild variant="primary" className="px-7 py-3.5" trackingLabel="Home Hero — Start">
            <Link href="/contact">
              Start a project
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </CTAButton>
          <CTAButton asChild variant="secondary" className="px-7 py-3.5" trackingLabel="Home Hero — Services">
            <Link href="/services">Explore services</Link>
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

export { HomeHero };
