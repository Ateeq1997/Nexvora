import type { MetadataRoute } from "next";

import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig;
  const lastModified = new Date(siteConfig.lastUpdated);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url, lastModified, changeFrequency: "monthly", priority: 1.0 },
    {
      url: `${url}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${url}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${url}/privacy-policy`,
      lastModified: new Date("2026-01-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${url}/terms-of-service`,
      lastModified: new Date("2026-01-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = serviceCategories.map(
    (category) => ({
      url: `${url}/services/${category.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const subServiceRoutes: MetadataRoute.Sitemap = serviceCategories.flatMap(
    (category) =>
      category.subServices.map((subService) => ({
        url: `${url}/services/${category.slug}/${subService.slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }))
  );

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...subServiceRoutes,
  ];
}
