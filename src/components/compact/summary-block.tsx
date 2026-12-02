import Link from "next/link";

import { CompactSection } from "./compact-section";
import { ChipRow } from "./chip-row";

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
 * One compact "at a glance" section: the page's core copy (kept in full for
 * search engines), key stats as glowing cards and quick facts.
 */
function SummaryBlock({ title, paragraphs, stats = [], facts = [], bestFor = [] }: SummaryBlockProps) {
  return (
    <CompactSection>
      <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="reveal flex flex-col gap-4">
          <h2 className="text-[clamp(1.75rem,1rem+2.2vw,2.75rem)]">{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base">
              {paragraph}
            </p>
          ))}
          {bestFor.length ? <ChipRow label="Best for" items={bestFor} className="mt-3" /> : null}
        </div>

        <div className="reveal flex flex-col gap-3">
          {stats.length ? (
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <li key={stat.value} className="glass spotlight flex flex-col gap-1.5 rounded-2xl p-5">
                  <span className="font-heading text-gradient text-2xl font-bold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-text-secondary text-sm leading-snug">{stat.label}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {facts.length ? (
            <dl className="glass grid grid-cols-2 gap-4 rounded-2xl p-5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <dt className="label-mono text-text-muted !text-[0.6rem]">{fact.label}</dt>
                  <dd className="text-text-primary text-sm font-semibold">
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
