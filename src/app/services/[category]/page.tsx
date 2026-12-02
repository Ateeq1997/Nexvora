import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChipRow } from "@/components/compact/chip-row";
import { CtaBand } from "@/components/compact/cta-band";
import { FeatureGrid } from "@/components/compact/feature-grid";
import { SummaryBlock } from "@/components/compact/summary-block";
import { FaqSection } from "@/components/sections/faq-section";
import { TrackPageView } from "@/components/analytics/track-page-view";
import { PageHero } from "@/components/sections/page-hero";
import { categoryPhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { CTAButton } from "@/components/ui/cta-button";
import { getServiceCategory, serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getIcon, type IconComponent } from "@/lib/icons";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  offersFromCategory,
  schemaIds,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";

type ServiceCategoryPageProps = {
  params: Promise<{ category: string }>;
};

// Dedicated 150-160 char meta descriptions per category — heroSubheadline is
// tuned for on-page display copy, not search-result length constraints.
const CATEGORY_META_DESCRIPTIONS: Record<string, string> = {
  development:
    "Web and mobile app development with Next.js, React, Node.js and Flutter: custom platforms, portals and business software engineered to be secure and scalable.",
  ecommerce:
    "Shopify, WordPress and WooCommerce development: conversion-focused online stores, SEO-safe platform migrations and monthly maintenance to keep you selling.",
  "ai-solutions":
    "AI solutions for business: chat assistants, AI agents, workflow automation and custom AI tools built on your own data, with guardrails and measurable ROI.",
  "seo-search":
    "SEO services covering technical SEO, content, Google Business Profile, indexing, AEO and GEO, so customers find you on Google, Maps and AI assistants.",
  "digital-marketing":
    "Digital marketing that pays for itself: full-funnel strategy, Google and Meta ads, social media marketing and management, all tracked to leads and sales.",
  "design-creative":
    "Logo and brand identity design, graphic design, UI/UX and campaign creative that make your business look credible, consistent and easy to choose.",
}

// Resolved once at module load (not during render) so rendering a category's
// icon never involves calling getIcon() inside the page component itself.
const categoryIcons: Record<string, IconComponent> = Object.fromEntries(
  serviceCategories.map((category) => [category.slug, getIcon(category.icon)])
);

const subServiceIcons: Record<string, IconComponent> = Object.fromEntries(
  serviceCategories.flatMap((category) =>
    category.subServices.map((subService) => [subService.slug, getIcon(subService.icon)])
  )
);

// Every valid path is pre-rendered, so anything else is a true 404 rather than
// the not-found screen sent with a 200 status.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: ServiceCategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getServiceCategory(categorySlug);

  if (!category) {
    return { title: "Services" };
  }

  return pageMetadata({
    title: `${category.title} Services`,
    description: categoryMetaDescription(category.slug, category.heroSubheadline),
    path: `/services/${category.slug}`,
    image: `/services/${category.slug}/opengraph-image`,
  });
}

function categoryMetaDescription(slug: string, fallback: string) {
  return CATEGORY_META_DESCRIPTIONS[slug] ?? fallback;
}

export default async function ServiceCategoryPage({
  params,
}: ServiceCategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getServiceCategory(categorySlug);

  if (!category) {
    notFound();
  }

  const Icon = categoryIcons[category.slug];
  const categoryUrl = `${siteConfig.url}/services/${category.slug}`;

  return (
    <>
      <TrackPageView
        eventName="service_page_view"
        params={{ category: category.slug }}
      />
      <JsonLd
        nodes={[
          webPageSchema({
            url: categoryUrl,
            name: `${category.title} Services | ${siteConfig.name}`,
            description: categoryMetaDescription(
              category.slug,
              category.heroSubheadline
            ),
            image: `/services/${category.slug}/opengraph-image`,
            mainEntityId: schemaIds.service(categoryUrl),
            speakable: true,
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            { name: category.title, url: categoryUrl },
          ]),
          serviceSchema({
            name: category.title,
            description: category.description,
            url: categoryUrl,
            offers: offersFromCategory(category, categoryUrl),
            tools: category.toolsUsed,
          }),
          itemListSchema(
            categoryUrl,
            `${category.title} services`,
            offersFromCategory(category, categoryUrl)
          ),
          faqSchema(category.faqs, categoryUrl),
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: category.title },
        ]}
        eyebrow={category.title}
        eyebrowIcon={<Icon className="text-accent size-5" aria-hidden="true" />}
        title={category.heroHeadline}
        subtitle={category.heroSubheadline}
        photo={categoryPhotos[category.slug]}
        actions={
          <>
            <CTAButton
              asChild
              variant="primary"
              trackingLabel={`${category.title} Hero — Get a Free Consultation`}
            >
              <Link href="/contact">Get a Free Consultation</Link>
            </CTAButton>
            <CTAButton
              asChild
              variant="secondary"
              trackingLabel={`${category.title} Hero — Explore Services`}
            >
              <Link href="/services">Explore All Services</Link>
            </CTAButton>
          </>
        }
      />

      <FeatureGrid
        eyebrow={`${category.subServices.length} services`}
        title={
          <>
            {category.title}, <span className="serif-accent text-gradient">done right.</span>
          </>
        }
        intro={category.tagline}
        items={category.subServices.map((subService) => {
          const SubIcon = subServiceIcons[subService.slug];
          return {
            title: subService.title,
            description: subService.shortDescription,
            href: `/services/${category.slug}/${subService.slug}`,
            icon: SubIcon ? <SubIcon aria-hidden="true" /> : undefined,
          };
        })}
      />

      <SummaryBlock
        title={`Why ${category.title} with ${siteConfig.name}`}
        paragraphs={category.overview}
        stats={category.benefits.slice(0, 3).map((benefit) => ({
          value: benefit.title,
          label: benefit.description,
        }))}
      />

      <section className="px-5 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-7xl">
          <ChipRow label="Built with" items={category.toolsUsed} />
        </div>
      </section>

      <FaqSection
        faqs={category.faqs}
        eyebrow="FAQ"
        title={`${category.title} questions`}
        className="py-14 md:py-20 lg:py-20"
      />

      <CtaBand
        heading={`Ready to start with ${category.title}?`}
        related={serviceCategories
          .filter((other) => other.slug !== category.slug)
          .map((other) => ({ label: other.title, href: `/services/${other.slug}` }))}
      />
    </>
  );
}
