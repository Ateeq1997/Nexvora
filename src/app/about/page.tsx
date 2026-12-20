import type { Metadata } from "next";

import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { CompactSection } from "@/components/compact/compact-section";
import { CtaBand } from "@/components/compact/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { serviceCategories } from "@/data/services";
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

const STORY = [
  "We started MaxNet Labs after seeing the same pattern again and again. A business would pay one company for a website, another for a store, a freelancer for ads and an SEO agency for rankings, and none of them talked to each other. The website looked fine but didn't convert. The ads sent traffic to the wrong pages. Nobody owned the result.",
  "So we built a team that does all of it properly and works from a single plan. Developers, ecommerce specialists, designers, SEO strategists and marketers share the same goals. When we build your Shopify store, we're already thinking about how it will rank and how the launch campaign will drive sales.",
  "Today we partner with startups, ecommerce brands and established companies across many industries. The principle hasn't changed: understand the business first, recommend only what will move the numbers, and stay accountable for the results long after launch.",
];

const WAYS = [
  { title: "Launch", text: "A new website, app or online store, designed and built to convert." },
  { title: "Launch + Grow", text: "We build it, then bring the traffic with SEO and marketing." },
  { title: "Growth Partnership", text: "An ongoing team for your web, AI and marketing roadmap." },
];

const BELIEFS = [
  {
    title: "Our Mission",
    text: "To help growing businesses win online by combining smart strategy, beautiful design and solid engineering in one accountable team, so every website, store, app and campaign we deliver earns its place in the business.",
  },
  {
    title: "Our Vision",
    text: "To be the digital partner growing businesses trust for the long term, known for honest advice, work that performs, and relationships that last far beyond a single project.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd nodes={aboutSchema} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About MaxNet Labs"
        title="One Digital Team"
        accent="For Ambitious Businesses."
        subtitle="MaxNet Labs brings developers, ecommerce specialists, designers and marketers together in one team, so your website, store, apps and campaigns are planned, built and grown as one."
        shape="rings"
      />

      <CompactSection eyebrow="Where We Come From">
        <div className="reveal flex max-w-3xl flex-col gap-5">
          {STORY.map((paragraph) => (
            <p key={paragraph} className="text-[1.05rem]">
              {paragraph}
            </p>
          ))}
        </div>
      </CompactSection>

      <CompactSection
        eyebrow="How We Work"
        intro="Clients work with us in one of three ways. Each step means a deeper partnership and more of your growth handled by one team."
      >
        <ol className="grid gap-3 md:grid-cols-3">
          {WAYS.map((way, index) => (
            <li key={way.title} className="reveal line-box flex flex-col p-6" data-highlight={index === WAYS.length - 1 || undefined}>
              <span className="num-outline">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-7">{way.title}</h3>
              <p className="mt-2.5 text-[0.95rem]">{way.text}</p>
            </li>
          ))}
        </ol>
      </CompactSection>

      <CompactSection
        eyebrow="What We Do"
        title={
          <>
            Six Areas. <span className="xp-accent">One Plan.</span>
          </>
        }
      >
        <ul className="reveal flex flex-col border-t border-white/[0.09]">
          {serviceCategories.map((category, index) => (
            <li key={category.slug}>
              <Link
                href={`/services/${category.slug}`}
                className="group flex items-baseline gap-5 border-b border-white/[0.09] py-5 transition-colors hover:border-[#5ee2ff]/40"
              >
                <span className="label-mono text-accent !text-[0.62rem]">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-heading text-[clamp(1.6rem,1.2rem+1.2vw,2.3rem)] leading-tight text-[#eef1f8] transition-colors group-hover:text-[#8debff]">
                  {category.title}
                </span>
                <span className="text-text-muted ml-auto hidden text-sm md:block">{category.tagline}</span>
                <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </CompactSection>

      <CompactSection eyebrow="What We Believe">
        <div className="grid gap-10 md:grid-cols-2">
          {BELIEFS.map((belief) => (
            <div key={belief.title} className="reveal flex flex-col gap-4">
              <h2 className="!text-[clamp(1.9rem,1.3rem+1.6vw,2.7rem)]">{belief.title}</h2>
              <p className="text-[1.05rem]">{belief.text}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12">
          <ApplyButton />
        </div>
      </CompactSection>

      <CtaBand heading="Questions about working with us?" />
    </>
  );
}
