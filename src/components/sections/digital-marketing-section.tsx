import { homeSectionPhotos } from "@/data/photos";
import { getServiceCategory } from "@/data/services";

import { SplitSection } from "./split-section";

function DigitalMarketingSection() {
  const category = getServiceCategory("digital-marketing");

  if (!category) return null;

  return (
    <SplitSection
      id="digital-marketing"
      eyebrow={category.title}
      heading={category.tagline}
      body="Strategy, paid ads and social media that reach the right people with the right message, with every campaign tracked to leads, sales and return on spend."
      checklistItems={category.subServices.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      }))}
      ctaLabel="Explore Digital Marketing"
      ctaHref={`/services/${category.slug}`}
      photo={homeSectionPhotos[category.slug]}
      visualPosition="left"
      className="bg-bg-surface"
    />
  );
}

export { DigitalMarketingSection };
