import type { Metadata } from "next";

import { CategoryJumpNav } from "@/components/sections/category-jump-nav";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServiceCategoryBlock } from "@/components/sections/service-category-block";
import { ServicesWhyStrip } from "@/components/sections/services-why-strip";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getIcon } from "@/lib/icons";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  itemListSchema,
  schemaIds,
  webPageSchema,
} from "@/lib/schema";

const description =
  "Explore Nexvora Digital's services: web and mobile development, Shopify and WordPress ecommerce, AI solutions, SEO, digital marketing and design.";

export const metadata: Metadata = pageMetadata({
  title: "Our Services",
  description,
  path: "/services",
  image: "/services/opengraph-image",
});

const pageUrl = `${siteConfig.url}/services`;

const servicesSchema = [
  webPageSchema({
    type: "CollectionPage",
    url: pageUrl,
    name: `Services | ${siteConfig.name}`,
    description,
    image: "/services/opengraph-image",
    mainEntityId: schemaIds.itemList(pageUrl),
    speakable: true,
  }),
  breadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: pageUrl },
  ]),
  itemListSchema(
    pageUrl,
    `${siteConfig.name} services`,
    serviceCategories.map((category) => ({
      name: category.title,
      url: `${siteConfig.url}/services/${category.slug}`,
      description: category.description,
    }))
  ),
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd nodes={servicesSchema} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our Services"
        title="Services to build, sell and grow online"
        subtitle="Explore six specialist service areas, from websites, stores and apps to AI, SEO and marketing. Choose one or combine several in a single plan with one point of contact."
        photo={pagePhotos.services}
      />

      <CategoryJumpNav
        categories={serviceCategories.map((category) => ({
          slug: category.slug,
          title: category.title,
        }))}
      />

      {serviceCategories.map((category, index) => {
        const Icon = getIcon(category.icon);
        return (
          <ServiceCategoryBlock
            key={category.slug}
            category={category}
            icon={Icon}
            reverse={index % 2 === 1}
            className={index % 2 === 1 ? "bg-bg-surface" : "bg-bg-base"}
          />
        );
      })}

      <ServicesWhyStrip />

      <ProcessSection />

      <FinalCtaSection
        heading="Not sure which service you need?"
        body="Not sure which service you need? Book a free discovery call and we'll recommend the right starting point for your goals and budget."
        primaryLabel="Talk to Us"
        primaryHref="/contact"
        secondaryLabel="Call Us Today"
        secondaryHref={`tel:${siteConfig.phone}`}
      />
    </>
  );
}
