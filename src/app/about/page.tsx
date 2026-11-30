import type { Metadata } from "next";

import { AboutMissionVision } from "@/components/sections/about-mission-vision";
import { AboutStats } from "@/components/sections/about-stats";
import { AboutStory } from "@/components/sections/about-story";
import { AboutTeam } from "@/components/sections/about-team";
import { AboutValues } from "@/components/sections/about-values";
import { AboutWhatWeDo } from "@/components/sections/about-what-we-do";
import { AboutWhyChooseUs } from "@/components/sections/about-why-choose-us";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ProcessSection } from "@/components/sections/process-section";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { publishedTeam } from "@/data/company";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, schemaIds, webPageSchema } from "@/lib/schema";

const description =
  "Nexvora Digital is a technology and digital growth agency serving businesses locally and internationally across development, ecommerce, AI, SEO, marketing and design.";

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
        subtitle="Nexvora Digital brings developers, ecommerce specialists, designers and marketers together in one team, so your website, store, apps and campaigns are planned, built and grown as one."
        photo={pagePhotos.about}
      />

      <AboutStory className="bg-bg-surface" />
      <AboutMissionVision className="bg-bg-base" />
      <AboutValues className="bg-bg-surface" />
      <AboutWhatWeDo className="bg-bg-base" />
      <AboutWhyChooseUs className="bg-bg-surface" />
      <AboutStats className="bg-bg-base" />
      <AboutTeam className="bg-bg-surface" />
      <ProcessSection
        className={publishedTeam.length > 0 ? "bg-bg-base" : "bg-bg-surface"}
      />

      <FinalCtaSection
        heading="Ready to meet the team?"
        body="Book a free discovery call. We'll listen, ask the right questions and share honest ideas, whether or not you work with us."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Call Us Today"
        secondaryHref={`tel:${siteConfig.phone}`}
      />
    </>
  );
}
