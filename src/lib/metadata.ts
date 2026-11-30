import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

type PageMetadataInput = {
  /** Page title. The layout's "%s | Nexvora Digital" template is applied unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Root-relative path, e.g. "/about". Use "" for the home page. */
  path: string;
  /** Root-relative social image path; a segment's own opengraph-image file takes priority. */
  image?: string;
  imageAlt?: string;
};

/**
 * Builds complete per-page metadata. Next.js replaces (rather than merges)
 * the layout's `openGraph` object when a page sets one, so every field —
 * site name, locale, type, image — is set here for each page, and the
 * Twitter card mirrors the page's own title and description.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image = "/opengraph-image",
  imageAlt,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const images = [
    {
      url: image,
      width: 1200,
      height: 630,
      alt: imageAlt ?? fullTitle,
    },
  ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
