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
          Pick What You Need. <span className="xp-accent">We Handle The Rest.</span>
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
              className="reveal line-box flex flex-col p-6 scroll-mt-28"
            >
              <div className="flex items-center justify-between">
                <span className="num-outline">{String(index + 1).padStart(2, "0")}</span>
                {Icon ? <Icon className="text-accent size-5" aria-hidden="true" /> : null}
              </div>

              <h3 className="mt-7">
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
                      className="text-text-secondary inline-flex border border-white/[0.1] px-2.5 py-1.5 font-mono text-[0.62rem] tracking-[0.12em] uppercase transition-colors hover:border-[#5ee2ff]/50 hover:text-[#5ee2ff]"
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
