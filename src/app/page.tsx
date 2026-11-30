import type { Metadata } from "next";

import { AiSection } from "@/components/sections/ai-section";
import { DesignCreativeSection } from "@/components/sections/design-creative-section";
import { DevelopmentSection } from "@/components/sections/development-section";
import { DigitalMarketingSection } from "@/components/sections/digital-marketing-section";
import { EcommerceSection } from "@/components/sections/ecommerce-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { Hero } from "@/components/sections/hero";
import { EngagementModels } from "@/components/sections/engagement-models";
import { IndustriesSection } from "@/components/sections/industries-section";
import { PlatformsStrip } from "@/components/sections/platforms-strip";
import { ProcessSection } from "@/components/sections/process-section";
import { SeoSection } from "@/components/sections/seo-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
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
  "Nexvora Digital builds web and mobile products, Shopify and WordPress ecommerce stores, AI solutions and digital marketing that help businesses grow online.";

const title = "Web, Ecommerce & Digital Marketing Agency";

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

      <Hero />
      <PlatformsStrip />
      <ServicesOverview />
      <WhyChooseUs />
      <DevelopmentSection />
      <EcommerceSection />
      <AiSection />
      <SeoSection />
      <DigitalMarketingSection />
      <DesignCreativeSection />
      <ProcessSection className="theme-ink bg-bg-base" />
      <IndustriesSection className="bg-bg-surface" />
      <EngagementModels className="bg-bg-base" />
      <FaqSection className="bg-bg-surface" />
      <FinalCtaSection className="bg-bg-base" />
    </>
  );
}
