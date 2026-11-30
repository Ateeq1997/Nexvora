import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CategoryBenefits } from "@/components/sections/category-benefits";
import { CategoryOfferings } from "@/components/sections/category-offerings";
import { CategoryOverview } from "@/components/sections/category-overview";
import { CategoryRelatedServices } from "@/components/sections/category-related-services";
import { CategoryTools } from "@/components/sections/category-tools";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ProcessTimeline } from "@/components/sections/process-timeline";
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

      <CategoryOverview
        category={category}
        icon={Icon}
        className="bg-bg-surface"
      />

      <CategoryOfferings category={category} className="bg-bg-base" />

      <CategoryBenefits category={category} className="bg-bg-surface" />

      <ProcessTimeline
        eyebrow={category.title}
        title="Our process"
        steps={category.processSteps}
        className="bg-bg-base"
      />

      <CategoryTools title={category.title} tools={category.toolsUsed} />

      <FaqSection
        faqs={category.faqs}
        eyebrow="FAQs"
        title={`${category.title} FAQs`}
      />

      <CategoryRelatedServices
        currentSlug={category.slug}
        className="bg-bg-surface"
      />

      <FinalCtaSection
        heading={`Ready to start your ${category.title} project?`}
        body="Book a free consultation and we'll map out exactly how we can help — no pressure, just a clear plan."
        primaryLabel="Get a Free Consultation"
        primaryHref="/contact"
        secondaryLabel="Call Us Today"
        secondaryHref={`tel:${siteConfig.phone}`}
      />
    </>
  );
}
