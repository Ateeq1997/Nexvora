import { companyInfo } from "@/data/company";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import type { Faq } from "@/types/faqs";
import type { ServiceCategory } from "@/types/services";

/**
 * Centralized schema.org (JSON-LD) builders.
 *
 * Every entity carries a stable `@id`, so nodes emitted on different pages
 * (and in different <script> tags on the same page) link into one entity
 * graph: each WebPage `isPartOf` the WebSite, which is `publisher`-ed by the
 * Organization, and every Service is `provider`-ed by that same
 * Organization. Search engines and AI answer engines use these links to
 * resolve "who is this business and what do they offer" with confidence.
 *
 * The Organization and WebSite nodes are emitted once, site-wide, from the
 * root layout. Pages reference them by `@id` instead of repeating them.
 */

export type SchemaObject = Record<string, unknown>;

export type BreadcrumbItem = {
  name: string;
  url: string;
};

const CONTEXT = "https://schema.org";
const { url: SITE_URL } = siteConfig;

export const schemaIds = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
  webPage: (pageUrl: string) => `${pageUrl}#webpage`,
  breadcrumb: (pageUrl: string) => `${pageUrl}#breadcrumb`,
  faq: (pageUrl: string) => `${pageUrl}#faq`,
  service: (pageUrl: string) => `${pageUrl}#service`,
  itemList: (pageUrl: string) => `${pageUrl}#itemlist`,
  primaryImage: (pageUrl: string) => `${pageUrl}#primaryimage`,
};

const ref = (id: string) => ({ "@id": id });

/** Wraps nodes in a single `@graph` document (one <script> per page). */
export function schemaGraph(nodes: SchemaObject[]): SchemaObject {
  return { "@context": CONTEXT, "@graph": nodes };
}

/* -------------------------------------------------------------------------- */
/*  Site-wide entities (emitted from the root layout)                         */
/* -------------------------------------------------------------------------- */

function postalAddress() {
  return { "@type": "PostalAddress", ...siteConfig.postalAddress };
}

/**
 * The business itself. Typed as both Organization and ProfessionalService (a
 * LocalBusiness subtype), which makes it eligible for Google's organization
 * knowledge panel and local business features at the same time.
 */
export function organizationSchema(): SchemaObject {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": schemaIds.organization,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: SITE_URL,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    // app/apple-icon.tsx renders a 180x180 PNG (Google needs >= 112x112).
    logo: {
      "@type": "ImageObject",
      "@id": schemaIds.logo,
      url: `${SITE_URL}/apple-icon`,
      contentUrl: `${SITE_URL}/apple-icon`,
      width: 180,
      height: 180,
      caption: siteConfig.name,
    },
    image: `${SITE_URL}/opengraph-image`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: postalAddress(),
    foundingDate: String(companyInfo.foundedYear),
    areaServed: { "@type": "Place", name: "Worldwide" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.openingHours.days,
      opens: siteConfig.openingHours.opens,
      closes: siteConfig.openingHours.closes,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: serviceCategories.flatMap((category) => [
      category.title,
      ...category.subServices.map((subService) => subService.title),
      ...category.toolsUsed,
    ]),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.name} Services`,
      itemListElement: serviceCategories.map((category) => {
        const categoryUrl = `${SITE_URL}/services/${category.slug}`;
        return {
          "@type": "OfferCatalog",
          name: category.title,
          url: categoryUrl,
          itemListElement: category.subServices.map((subService) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": schemaIds.service(`${categoryUrl}/${subService.slug}`),
              name: subService.title,
              url: `${categoryUrl}/${subService.slug}`,
            },
          })),
        };
      }),
    },
    sameAs: siteConfig.social.map((social) => social.href),
  };
}

export function websiteSchema(): SchemaObject {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    url: SITE_URL,
    name: siteConfig.name,
    alternateName: siteConfig.legalName,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: ref(schemaIds.organization),
  };
}

/* -------------------------------------------------------------------------- */
/*  Per-page entities                                                          */
/* -------------------------------------------------------------------------- */

type WebPageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage"
  | "FAQPage";

type WebPageInput = {
  type?: WebPageType;
  url: string;
  name: string;
  description: string;
  /** Absolute or root-relative URL of the page's social/preview image. */
  image?: string;
  /** `@id` of the entity this page is primarily about. */
  mainEntityId?: string;
  hasBreadcrumb?: boolean;
  /**
   * Marks the H1 and the paragraph straight after it as the page's spoken
   * summary for voice assistants (schema.org SpeakableSpecification).
   */
  speakable?: boolean;
  datePublished?: string;
  dateModified?: string;
};

export function webPageSchema(page: WebPageInput): SchemaObject {
  const image = page.image
    ? page.image.startsWith("http")
      ? page.image
      : `${SITE_URL}${page.image}`
    : undefined;

  return {
    "@type": page.type ?? "WebPage",
    "@id": schemaIds.webPage(page.url),
    url: page.url,
    name: page.name,
    description: page.description,
    inLanguage: siteConfig.language,
    isPartOf: ref(schemaIds.website),
    about: ref(schemaIds.organization),
    publisher: ref(schemaIds.organization),
    ...(page.mainEntityId && { mainEntity: ref(page.mainEntityId) }),
    ...(page.hasBreadcrumb !== false && {
      breadcrumb: ref(schemaIds.breadcrumb(page.url)),
    }),
    ...(image && {
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": schemaIds.primaryImage(page.url),
        url: image,
        contentUrl: image,
        width: 1200,
        height: 630,
      },
    }),
    ...(page.speakable && {
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h1 + p"],
      },
    }),
    ...(page.datePublished && { datePublished: page.datePublished }),
    dateModified: page.dateModified ?? siteConfig.lastUpdated,
  };
}

/** `pageUrl` is the URL of the page the trail belongs to (its last item). */
export function breadcrumbSchema(
  items: BreadcrumbItem[],
  pageUrl = items[items.length - 1]?.url ?? SITE_URL
): SchemaObject {
  return {
    "@type": "BreadcrumbList",
    "@id": schemaIds.breadcrumb(pageUrl),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

type ServiceSchemaInput = {
  name: string;
  description: string;
  url: string;
  /** Broader category this service belongs to. */
  category?: string;
  /** Who the service is for. */
  audiences?: string[];
  /** Features or components included in the service. */
  included?: { name: string; description: string }[];
  /** Sub-services offered under this service (category pages). */
  offers?: { name: string; description: string; url: string }[];
  related?: { name: string; url: string }[];
  /** Tools and platforms used to deliver it. */
  tools?: string[];
};

export function serviceSchema(service: ServiceSchemaInput): SchemaObject {
  const schema: SchemaObject = {
    "@type": "Service",
    "@id": schemaIds.service(service.url),
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: service.url,
    mainEntityOfPage: ref(schemaIds.webPage(service.url)),
    provider: ref(schemaIds.organization),
    brand: ref(schemaIds.organization),
    areaServed: { "@type": "Place", name: "Worldwide" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/contact`,
      servicePhone: siteConfig.phone,
      availableLanguage: "English",
    },
    termsOfService: `${SITE_URL}/terms-of-service`,
  };

  if (service.category) schema.category = service.category;

  if (service.audiences?.length) {
    schema.audience = service.audiences.map((audienceType) => ({
      "@type": "BusinessAudience",
      audienceType,
    }));
  }

  if (service.tools?.length) {
    schema.keywords = service.tools.join(", ");
  }

  const catalogItems = service.offers?.length
    ? service.offers.map((offer) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": schemaIds.service(offer.url),
          name: offer.name,
          description: offer.description,
          url: offer.url,
        },
      }))
    : service.included?.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.description,
        },
      }));

  if (catalogItems?.length) {
    schema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: service.offers?.length
        ? `${service.name} Services`
        : `What's included in ${service.name}`,
      itemListElement: catalogItems,
    };
  }

  if (service.related?.length) {
    schema.isRelatedTo = service.related.map((related) => ({
      "@type": "Service",
      "@id": schemaIds.service(related.url),
      name: related.name,
      url: related.url,
    }));
  }

  return schema;
}

/**
 * FAQPage node. Only one per page is valid, and every question must also be
 * visible on the page (the FAQ accordion renders all answers into the HTML).
 */
export function faqSchema(faqs: Faq[], pageUrl: string): SchemaObject {
  return {
    "@type": "FAQPage",
    "@id": schemaIds.faq(pageUrl),
    url: pageUrl,
    inLanguage: siteConfig.language,
    isPartOf: ref(schemaIds.website),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema(
  pageUrl: string,
  name: string,
  items: { name: string; url: string; description?: string }[]
): SchemaObject {
  return {
    "@type": "ItemList",
    "@id": schemaIds.itemList(pageUrl),
    name,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
      ...(item.description && { description: item.description }),
    })),
  };
}

/** Convenience helper for pages that only need offers derived from a ServiceCategory. */
export function offersFromCategory(
  category: ServiceCategory,
  categoryUrl: string
) {
  return category.subServices.map((subService) => ({
    name: subService.title,
    description: subService.shortDescription,
    url: `${categoryUrl}/${subService.slug}`,
  }));
}
