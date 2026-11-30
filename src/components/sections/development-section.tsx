import { homeSectionPhotos } from "@/data/photos";
import { getServiceCategory } from "@/data/services";

import { SplitSection } from "./split-section";

function DevelopmentSection() {
  const category = getServiceCategory("development");

  if (!category) return null;

  return (
    <SplitSection
      id="development"
      eyebrow={category.title}
      heading={category.tagline}
      body="From customer-facing apps to the internal systems your team relies on, we plan, design and engineer software that is fast, secure and built to grow with you."
      checklistItems={category.subServices.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      }))}
      ctaLabel="Explore Development"
      ctaHref={`/services/${category.slug}`}
      photo={homeSectionPhotos[category.slug]}
      className="bg-bg-surface"
    />
  );
}

export { DevelopmentSection };
