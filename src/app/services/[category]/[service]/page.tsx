import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChipRow } from "@/components/compact/chip-row";
import { CtaBand } from "@/components/compact/cta-band";
import { FeatureGrid } from "@/components/compact/feature-grid";
import { StepStrip } from "@/components/compact/step-strip";
import { SummaryBlock } from "@/components/compact/summary-block";
import { FaqSection } from "@/components/sections/faq-section";
import { TrackPageView } from "@/components/analytics/track-page-view";
import { PageHero } from "@/components/sections/page-hero";
import { categoryShapes } from "@/components/field/category-shapes";
import { JsonLd } from "@/components/seo/json-ld";
import { CTAButton } from "@/components/ui/cta-button";
import { getServiceDetail } from "@/data/service-details";
import {
  findServiceLocation,
  getServiceCategory,
  getSubService,
  serviceCategories,
} from "@/data/services";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  schemaIds,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";

type ServiceDetailPageProps = {
  params: Promise<{ category: string; service: string }>;
};

// Every valid path is pre-rendered, so anything else is a true 404 rather than
// the not-found screen sent with a 200 status.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.flatMap((category) =>
    category.subServices.map((subService) => ({
      category: category.slug,
      service: subService.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { category: categorySlug, service: serviceSlug } = await params;
  const subService = getSubService(categorySlug, serviceSlug);
  const detail = subService ? getServiceDetail(serviceSlug) : undefined;

  if (!subService || !detail) {
    return { title: "Services" };
  }

  return pageMetadata({
    title: detail.metaTitle,
    absoluteTitle: true,
    description: detail.metaDescription,
    path: `/services/${categorySlug}/${serviceSlug}`,
    image: `/services/${categorySlug}/${serviceSlug}/opengraph-image`,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { category: categorySlug, service: serviceSlug } = await params;
  const category = getServiceCategory(categorySlug);
  const subService = getSubService(categorySlug, serviceSlug);
  const detail = getServiceDetail(serviceSlug);

  if (!category || !subService || !detail) {
    notFound();
  }

  const servicePath = `/services/${category.slug}/${detail.slug}`;
  const serviceUrl = `${siteConfig.url}${servicePath}`;
  const relatedServices = detail.relatedServices.flatMap((slug) => {
    const location = findServiceLocation(slug);
    return location
      ? [
          {
            name: location.subService.title,
            url: `${siteConfig.url}/services/${location.category.slug}/${location.subService.slug}`,
          },
        ]
      : [];
  });

  return (
    <>
      <TrackPageView
        eventName="service_page_view"
        params={{ category: category.slug, service: detail.slug }}
      />
      <JsonLd
        nodes={[
          webPageSchema({
            url: serviceUrl,
            name: detail.metaTitle,
            description: detail.metaDescription,
            image: `${servicePath}/opengraph-image`,
            mainEntityId: schemaIds.service(serviceUrl),
            speakable: true,
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            {
              name: category.title,
              url: `${siteConfig.url}/services/${category.slug}`,
            },
            { name: detail.title, url: serviceUrl },
          ]),
          serviceSchema({
            name: detail.title,
            description: `${detail.intro[0]} ${detail.intro[1]}`,
            url: serviceUrl,
            category: category.title,
            audiences: detail.idealFor,
            included: detail.whatsIncluded.map((item) => ({
              name: item.title,
              description: item.description,
            })),
            related: relatedServices,
            tools: detail.tools,
          }),
          faqSchema(detail.faqs, serviceUrl),
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: category.title, href: `/services/${category.slug}` },
          { label: detail.title },
        ]}
        eyebrow={detail.title}
        title={detail.heroHeadline}
        subtitle={detail.heroSubheadline}
        shape={categoryShapes[category.slug]}
        actions={
          <>
            <CTAButton
              asChild
              variant="primary"
              trackingLabel={`${detail.title} Hero — Get a Free Consultation`}
            >
              <Link href="/contact">Get a Free Consultation</Link>
            </CTAButton>
            <CTAButton
              asChild
              variant="secondary"
              trackingLabel={`${detail.title} Hero — Explore Services`}
            >
              <Link href="/services">Explore All Services</Link>
            </CTAButton>
          </>
        }
      />

      <SummaryBlock
        title={`${detail.title} at a glance`}
        paragraphs={detail.intro}
        stats={detail.whyItMatters.slice(0, 3).map((item) => ({
          value: item.statOrPoint,
          label: item.description,
        }))}
        facts={[
          { label: "Turnaround", value: detail.turnaround },
          { label: "Engagement", value: detail.engagementModel },
          { label: "Part of", value: category.title, href: `/services/${category.slug}` },
          { label: "Pricing", value: "Fixed quote" },
        ]}
        bestFor={detail.idealFor}
      />

      <FeatureGrid
        eyebrow="What's included"
        title={
          <>
            Everything in <span className="serif-accent text-gradient">{detail.title}</span>
          </>
        }
        items={detail.whatsIncluded}
        footer={
          <>
            <ChipRow label="You get" items={detail.deliverables} />
            <ChipRow label="Built with" items={detail.tools} />
          </>
        }
      />

      <StepStrip
        title={`How we deliver ${detail.title}`}
        steps={detail.process}
      />

      <FaqSection
        faqs={detail.faqs}
        eyebrow="FAQ"
        title={`${detail.title} questions`}
        className="py-14 md:py-20 lg:py-20"
      />

      <CtaBand
        heading={`Ready for ${detail.title}?`}
        related={relatedServices.map((service) => ({
          label: service.name,
          href: service.url.replace(siteConfig.url, ""),
        }))}
      />
    </>
  );
}
