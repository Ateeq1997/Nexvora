import { homeSectionPhotos } from "@/data/photos";
import { getServiceCategory } from "@/data/services";

import { SplitSection } from "./split-section";

function EcommerceSection() {
  const category = getServiceCategory("ecommerce");

  if (!category) return null;

  return (
    <SplitSection
      id="ecommerce"
      eyebrow={category.title}
      heading={category.tagline}
      body="We design, build and maintain Shopify, WordPress and WooCommerce stores that load fast, rank in search and make it easy for customers to check out."
      checklistItems={category.subServices.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      }))}
      ctaLabel="Explore Ecommerce Services"
      ctaHref={`/services/${category.slug}`}
      photo={homeSectionPhotos[category.slug]}
      visualPosition="left"
    />
  );
}

export { EcommerceSection };
