import Link from "next/link";

import { ChipRow } from "./chip-row";
import { CompactSection } from "./compact-section";

type Stat = { value: string; label: string };
type Fact = { label: string; value: string; href?: string };

type SummaryBlockProps = {
  title: string;
  paragraphs: readonly string[];
  stats?: Stat[];
  facts?: Fact[];
  bestFor?: string[];
};

/**
 * "At a glance" section: the page's core copy (kept in full for search
 * engines), key points as numbered lines and a quick-facts list.
 */
function SummaryBlock({ title, paragraphs, stats = [], facts = [], bestFor = [] }: SummaryBlockProps) {
  const words = title.split(" ");
  const cut = Math.max(1, Math.ceil(words.length / 2));
  return (
    <CompactSection>
      <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="reveal flex flex-col gap-5">
          <h2 className="display-2 !text-[clamp(2rem,1.2rem+2.4vw,3.4rem)]">
            {words.slice(0, cut).join(" ")}{" "}
            <span className="xp-accent">{words.slice(cut).join(" ")}</span>
          </h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-[1.05rem]">
              {paragraph}
            </p>
          ))}
          {bestFor.length ? <ChipRow label="Best for" items={bestFor} className="mt-3" /> : null}
        </div>

        <div className="reveal flex flex-col gap-8">
          {stats.length ? (
            <ol className="flex flex-col">
              {stats.map((stat, index) => (
                <li key={stat.value} className="flex gap-5 border-b border-white/[0.09] py-5 first:pt-0">
                  <span className="label-mono text-accent pt-1.5 !text-[0.62rem]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex flex-col gap-1">
                    <span className="font-heading text-[1.6rem] leading-tight text-[#eef1f8]">{stat.value}</span>
                    <span className="text-text-secondary text-sm leading-snug">{stat.label}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : null}

          {facts.length ? (
            <dl className="line-box grid grid-cols-2 gap-5 p-5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1.5">
                  <dt className="label-mono text-text-muted !text-[0.58rem]">{fact.label}</dt>
                  <dd className="text-text-primary text-sm font-medium">
                    {fact.href ? (
                      <Link href={fact.href} className="hover:text-accent transition-colors">
                        {fact.value}
                      </Link>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </CompactSection>
  );
}

export { SummaryBlock };
