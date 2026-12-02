import Link from "next/link";
import * as React from "react";

import { AnimatedGroup } from "@/components/ui/animated-group";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionImage } from "@/components/ui/section-image";
import type { Photo } from "@/data/photos";

function HeroBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="aurora top-[-18rem] right-[-12rem] size-[40rem] bg-[radial-gradient(circle,rgb(79_125_255/0.2)_0%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="aurora bottom-[-22rem] left-[-16rem] size-[34rem] bg-[radial-gradient(circle,rgb(155_107_255/0.12)_0%,transparent_62%)] [animation-delay:-7s]"
      />
    </>
  );
}

type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  breadcrumbs: Crumb[];
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  photo?: Photo;
  photoClassName?: string;
};

/** The hero at the top of every inner page. */
function PageHero({
  breadcrumbs,
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  actions,
  photo,
  photoClassName = "aspect-[16/10] lg:aspect-[4/3]",
}: PageHeroProps) {
  return (
    <section className="bg-bg-base relative -mt-16 overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <HeroBackdrop />

      <AnimatedGroup mode="enter" className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-6 pb-12 sm:px-6 md:pt-8 md:pb-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pt-10 lg:pb-20">
        <div className="flex min-w-0 flex-col items-start gap-4 text-left md:gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="text-text-muted flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tracking-[0.12em] uppercase">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={crumb.label}>
                  {index > 0 ? <li aria-hidden="true">/</li> : null}
                  {crumb.href ? (
                    <li>
                      <Link
                        href={crumb.href}
                        className="hover:text-text-primary transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    </li>
                  ) : (
                    <li className="text-text-primary" aria-current="page">
                      {crumb.label}
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </nav>

          <div className="flex items-center gap-3">
            {eyebrowIcon ? (
              <div className="flex size-10 items-center justify-center rounded-xl bg-tile text-tile-fg ring-1 ring-white/10 [&_svg]:text-tile-fg">
                {eyebrowIcon}
              </div>
            ) : null}
            <Eyebrow>
              {eyebrow}
            </Eyebrow>
          </div>

          <h1 className="text-[clamp(2.25rem,1.1rem+3.2vw,4rem)] leading-[1.02]">{title}</h1>
          <p className="max-w-2xl text-base md:text-lg">{subtitle}</p>

          {actions ? (
            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              {actions}
            </div>
          ) : null}
        </div>

        {photo ? (
          <SectionImage
            photo={photo}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={photoClassName}
            preload
          />
        ) : null}
      </AnimatedGroup>
    </section>
  );
}

export { HeroBackdrop, PageHero };
