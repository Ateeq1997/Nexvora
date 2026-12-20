import type { Metadata } from "next";

import { HomeExperience } from "@/components/experience/home-experience";
import { JsonLd } from "@/components/seo/json-ld";
import { homeScenes } from "@/data/home-scenes";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { itemListSchema, schemaIds, webPageSchema } from "@/lib/schema";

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
];

export default function HomePage() {
  return (
    <>
      <JsonLd nodes={homeSchema} />
      <HomeExperience scenes={homeScenes} />
    </>
  );
}
