import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, ShoppingBag, TrendingUp } from "lucide-react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { CTAButton } from "@/components/ui/cta-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GradientText } from "@/components/ui/gradient-text";
import { pagePhotos } from "@/data/photos";

import { HeroBackdrop } from "./page-hero";

const heroPromises = [
  "Fixed-price proposals",
  "Senior specialists only",
  "Support long after launch",
];

function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <HeroBackdrop />

      <AnimatedGroup className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pt-10 pb-16 sm:px-6 md:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-8 lg:pt-16 lg:pb-28">
        <div className="flex min-w-0 flex-col items-start gap-5 text-left md:gap-6">
          <Eyebrow>Web, Ecommerce, AI &amp; Growth Agency</Eyebrow>
          <h1>
            Websites, Stores &amp; Systems That{" "}
            <GradientText>Grow Your Revenue</GradientText>
          </h1>
          <p className="max-w-xl text-base md:text-lg">
            We design and build high-performing websites, Shopify and
            WordPress stores, apps and AI tools, then market them with SEO and
            paid media, so every part of your online growth works together
            under one team.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
            <CTAButton asChild variant="primary" trackingLabel="Home Hero — Proposal">
              <Link href="/contact">
                Get a Free Proposal
                <ArrowRight aria-hidden="true" />
              </Link>
            </CTAButton>
            <CTAButton asChild variant="secondary" trackingLabel="Home Hero — Services">
              <Link href="/services">Explore Our Services</Link>
            </CTAButton>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {heroPromises.map((promise) => (
              <li
                key={promise}
                className="text-text-secondary flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="text-success size-4" aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-[linear-gradient(135deg,var(--accent-glow)_0%,var(--accent-secondary)_100%)] opacity-20"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)] ring-1 ring-black/5">
            <Image
              src={pagePhotos.homeHero.src}
              alt={pagePhotos.homeHero.alt}
              fill
              preload
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="border-border bg-bg-elevated/95 absolute -top-5 -left-3 hidden items-center gap-3 rounded-2xl border p-3 pr-5 shadow-[var(--shadow-lift)] backdrop-blur sm:flex lg:-left-10">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--accent-button-start)_0%,var(--accent-button-end)_100%)] text-white">
              <ShoppingBag className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-text-primary text-sm font-semibold">
                Shopify &amp; WooCommerce
              </span>
              <span className="text-text-muted text-xs">Stores built to convert</span>
            </span>
          </div>

          <div className="border-border bg-bg-elevated/95 absolute -right-3 -bottom-6 hidden w-56 flex-col gap-3 rounded-2xl border p-4 shadow-[var(--shadow-lift)] backdrop-blur sm:flex lg:-right-8">
            <span className="text-text-muted flex items-center gap-2 text-xs font-medium">
              <Gauge className="text-accent size-4" aria-hidden="true" />
              Core Web Vitals
            </span>
            <span className="text-text-primary text-sm font-semibold">
              Built to pass on mobile
            </span>
            <span aria-hidden="true" className="flex h-12 items-end gap-1.5">
              {[35, 48, 42, 60, 72, 68, 88].map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-sm bg-[linear-gradient(180deg,var(--accent)_0%,var(--accent-secondary)_100%)] opacity-80"
                />
              ))}
            </span>
          </div>

          <div className="absolute bottom-6 -left-6 hidden aspect-[4/3] w-[34%] overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-lift)] lg:block">
            <Image
              src={pagePhotos.homeHeroInset.src}
              alt={pagePhotos.homeHeroInset.alt}
              fill
              sizes="16vw"
              className="object-cover"
            />
          </div>

          <div className="absolute top-1/2 -right-4 hidden size-14 -translate-y-1/2 items-center justify-center rounded-2xl bg-white text-[#be185d] shadow-[var(--shadow-lift)] xl:flex">
            <TrendingUp className="size-6" aria-hidden="true" />
          </div>
        </div>
      </AnimatedGroup>
    </section>
  );
}

export { Hero };
