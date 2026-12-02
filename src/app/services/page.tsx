import type { Metadata } from "next";

import { CategoryDirectory } from "@/components/compact/category-directory";
import { CtaBand } from "@/components/compact/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  itemListSchema,
  schemaIds,
  webPageSchema,
} from "@/lib/schema";

const description =
  "Explore MaxNet Labs's services: web and mobile development, Shopify and WordPress ecommerce, AI solutions, SEO, digital marketing and design.";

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

      <CategoryDirectory />

      <CtaBand
        heading="Not sure where to start?"
        accent="Ask us."
        body="Tell us your goal and budget. We'll recommend the right starting point, free."
      />
    </>
  );
}
