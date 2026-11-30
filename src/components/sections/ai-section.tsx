import { homeSectionPhotos } from "@/data/photos";
import { getServiceCategory } from "@/data/services";

import { SplitSection } from "./split-section";

function AiSection() {
  const category = getServiceCategory("ai-solutions");

  if (!category) return null;

  return (
    <SplitSection
      id="ai-solutions"
      eyebrow={category.title}
      heading={category.tagline}
      body="Chat assistants, AI agents and automations connected to your own data and tools, taking repetitive work off your team while you stay in control."
      checklistItems={category.subServices.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      }))}
      ctaLabel="Explore AI Solutions"
      ctaHref={`/services/${category.slug}`}
      photo={homeSectionPhotos[category.slug]}
      className="bg-bg-surface"
    />
  );
}

export { AiSection };
