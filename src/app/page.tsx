import type { Metadata } from "next";

import { AiShowcase } from "@/components/home/ai-showcase";
import { HomeCta } from "@/components/home/home-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ServicesBento } from "@/components/home/services-bento";
import { TechMarquee } from "@/components/home/tech-marquee";
import { FaqSection } from "@/components/sections/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  faqSchema,
  itemListSchema,
  schemaIds,
  webPageSchema,
} from "@/lib/schema";

const description =
  "MaxNet Labs builds websites, Shopify and WordPress stores, apps and AI tools, then grows them with SEO and digital marketing. One senior team.";

const title = "Web, Ecommerce & AI Agency";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "",
});

const pageUrl = siteConfig.url;

const homeSchema = [
  webPageSchema({
    url: pageUrl,
    name: `${siteConfig.name} | ${title}`,
    description,
    image: "/opengraph-image",
    mainEntityId: schemaIds.organization,
    hasBreadcrumb: false,
    speakable: true,
  }),
  itemListSchema(
    pageUrl,
    `${siteConfig.name} service areas`,
    serviceCategories.map((category) => ({
      name: category.title,
      url: `${siteConfig.url}/services/${category.slug}`,
      description: category.tagline,
    }))
  ),
  faqSchema(faqs, pageUrl),
];

export default function HomePage() {
  return (
    <>
      <JsonLd nodes={homeSchema} />

      <HomeHero />
      <TechMarquee />
      <AiShowcase />
      <ServicesBento />
      <HowItWorks />
      <FaqSection eyebrow="FAQ" title="Quick answers" className="bg-bg-base" />
      <HomeCta />
    </>
  );
}
