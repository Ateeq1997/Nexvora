import type { Metadata } from "next";

import { CtaBand } from "@/components/compact/cta-band";
import { AboutMissionVision } from "@/components/sections/about-mission-vision";
import { AboutStats } from "@/components/sections/about-stats";
import { AboutStory } from "@/components/sections/about-story";
import { AboutTeam } from "@/components/sections/about-team";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { publishedTeam } from "@/data/company";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, schemaIds, webPageSchema } from "@/lib/schema";

const description =
  "MaxNet Labs is a technology and digital growth agency serving businesses locally and internationally across development, ecommerce, AI, SEO, marketing and design.";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description,
  path: "/about",
});

const pageUrl = `${siteConfig.url}/about`;

const aboutSchema = [
  webPageSchema({
    type: "AboutPage",
    url: pageUrl,
    name: `About ${siteConfig.name}`,
    description,
    image: "/opengraph-image",
    mainEntityId: schemaIds.organization,
    speakable: true,
  }),
  breadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "About Us", url: pageUrl },
  ]),
  // Published team members only; "[...]" placeholders are filtered out.
  ...publishedTeam.map((member) => ({
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    worksFor: { "@id": schemaIds.organization },
    ...(member.linkedinUrl.startsWith("http") && {
      sameAs: [member.linkedinUrl],
    }),
  })),
];

export default function AboutPage() {
  return (
    <>
      <JsonLd nodes={aboutSchema} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About Us"
        title="The digital team growing businesses rely on"
        subtitle="MaxNet Labs brings developers, ecommerce specialists, designers and marketers together in one team, so your website, store, apps and campaigns are planned, built and grown as one."
        photo={pagePhotos.about}
      />

      <AboutStory />
      <AboutMissionVision />
      <AboutStats />
      <AboutTeam />

      <CtaBand
        heading="Want to work with us?"
        accent="Let's talk."
        body="Book a free discovery call. Honest ideas, whether or not you hire us."
      />
    </>
  );
}
