import { AnimatedGroup } from "@/components/ui/animated-group";
import { Section } from "@/components/ui/section";
import { SectionImage } from "@/components/ui/section-image";
import { teamPhoto } from "@/data/service-images";
import { cn } from "@/lib/utils";

const STORY_PARAGRAPHS = [
  "We started Nexvora Digital after seeing the same pattern again and again. A business would pay one company for a website, another for a store, a freelancer for ads and an SEO agency for rankings, and none of them talked to each other. The website looked fine but didn't convert. The ads sent traffic to the wrong pages. Nobody owned the result.",
  "So we built a team that does all of it properly and works from a single plan. Developers, ecommerce specialists, designers, SEO strategists and marketers share the same goals. When we build your Shopify store, we're already thinking about how it will rank and how the launch campaign will drive sales.",
  "Today we partner with startups, ecommerce brands and established companies across many industries. The principle hasn't changed: understand the business first, recommend only what will move the numbers, and stay accountable for the results long after launch.",
];

type AboutStoryProps = {
  className?: string;
};

function AboutStory({ className }: AboutStoryProps) {
  return (
    <Section className={cn("bg-bg-base", className)}>
      <AnimatedGroup className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-4">
          <h2>Our Story</h2>
          {STORY_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph} className="text-base">
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <SectionImage
            photo={{
              src: teamPhoto,
              alt: "A technology team working in a modern office",
            }}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[16/10] lg:aspect-[4/3]"
          />
        </div>
      </AnimatedGroup>
    </Section>
  );
}

export { AboutStory };
