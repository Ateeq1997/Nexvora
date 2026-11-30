import { homeSectionPhotos } from "@/data/photos";
import { getServiceCategory } from "@/data/services";

import { SplitSection } from "./split-section";

function DesignCreativeSection() {
  const category = getServiceCategory("design-creative");

  if (!category) return null;

  return (
    <SplitSection
      id="design-creative"
      eyebrow={category.title}
      heading={category.tagline}
      body="Logos, brand identities, interfaces and campaign creative that make your business look as good as it is, and make customers more confident choosing you."
      checklistItems={category.subServices.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      }))}
      ctaLabel="Explore Design Services"
      ctaHref={`/services/${category.slug}`}
      photo={homeSectionPhotos[category.slug]}
    />
  );
}

export { DesignCreativeSection };
