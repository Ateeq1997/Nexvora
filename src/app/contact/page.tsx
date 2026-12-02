import type { Metadata } from "next";

import { ContactFormLoader } from "@/components/sections/contact-form-loader";
import { ContactInfo } from "@/components/sections/contact-info";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { pagePhotos } from "@/data/photos";
import { JsonLd } from "@/components/seo/json-ld";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  schemaIds,
  webPageSchema,
} from "@/lib/schema";
import type { Faq } from "@/types/faqs";

const description =
  "Contact MaxNet Labs for a free discovery call and fixed-price proposal for your website, online store, app, AI, SEO or marketing project.";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description,
  path: "/contact",
});

const pageUrl = `${siteConfig.url}/contact`;

const CONTACT_FAQS: Faq[] = [
  {
    question: "How quickly will you respond?",
    answer:
      "We reply to every enquiry within one business day, usually much sooner. If your request is urgent, call or message us on WhatsApp.",
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "A specialist reviews your details and books a free discovery call. Within a few days of that call, you receive a written proposal with scope, fixed pricing and a timeline.",
  },
  {
    question: "Do you work with clients in other countries?",
    answer:
      "Yes. We work with clients across time zones and schedule calls at times that suit you.",
  },
  {
    question: "Can you sign an NDA before we share details?",
    answer:
      "Of course. Let us know in your message and we'll send a mutual NDA before discussing anything confidential.",
  },
];

const contactSchema = [
  webPageSchema({
    type: "ContactPage",
    url: pageUrl,
    name: `Contact ${siteConfig.name}`,
    description,
    image: "/opengraph-image",
    mainEntityId: schemaIds.organization,
    speakable: true,
  }),
  breadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Contact Us", url: pageUrl },
  ]),
  faqSchema(CONTACT_FAQS, pageUrl),
];

export default function ContactPage() {
  return (
    <>
      <JsonLd nodes={contactSchema} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="Contact Us"
        title="Tell us about your project"
        subtitle="Share a few details about what you want to achieve. A specialist will reply within one business day to arrange a free discovery call."
        photo={pagePhotos.contact}
      />

      <Section className="bg-bg-surface">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-[clamp(1.75rem,1rem+2.2vw,2.75rem)]">Send a message</h2>
            <p className="mt-2 mb-8 text-base">
              We reply within one business day.
            </p>
            <ContactFormLoader />
          </div>

          <div>
            <h2 className="mb-6 text-2xl">Or reach us directly</h2>
            <ContactInfo />
          </div>
        </div>
      </Section>

      <FaqSection
        faqs={CONTACT_FAQS}
        eyebrow="FAQ"
        title="Before you get in touch"
        className="py-14 md:py-20 lg:py-20"
      />
    </>
  );
}
