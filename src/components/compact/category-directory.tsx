import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { serviceCategories } from "@/data/services";
import { getIcon, type IconComponent } from "@/lib/icons";

import { CompactSection } from "./compact-section";

// Resolved at module load, never during render.
const icons: Record<string, IconComponent> = Object.fromEntries(
  serviceCategories.map((category) => [category.slug, getIcon(category.icon)])
);

/** Every service area and its services on one screen: a linked bento grid. */
function CategoryDirectory() {
  return (
    <CompactSection
      eyebrow={`${serviceCategories.length} service areas`}
      title={
        <>
          Pick what you need. <span className="serif-accent text-gradient">We handle the rest.</span>
        </>
      }
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.map((category, index) => {
          const Icon = icons[category.slug];
          return (
            <li
              key={category.slug}
              id={category.slug}
              className="reveal glass spotlight flex flex-col rounded-3xl p-6 scroll-mt-28"
            >
              <div className="flex items-center justify-between">
                <span className="bg-tile text-tile-fg flex size-11 items-center justify-center rounded-2xl ring-1 ring-white/10">
                  {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
                </span>
                <span className="label-mono text-text-muted !text-[0.6rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-xl">
                <Link
                  href={`/services/${category.slug}`}
                  className="group hover:text-accent inline-flex items-center gap-1.5 transition-colors"
                >
                  {category.title}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </h3>
              <p className="mt-2 text-sm">{category.tagline}</p>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                {category.subServices.map((subService) => (
                  <li key={subService.slug}>
                    <Link
                      href={`/services/${category.slug}/${subService.slug}`}
                      className="text-text-secondary inline-flex rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#5ee2ff]/50 hover:text-[#5ee2ff]"
                    >
                      {subService.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </CompactSection>
  );
}

export { CategoryDirectory };
