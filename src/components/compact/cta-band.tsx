import { AskAiButton } from "./ask-ai-button";
import { ChipRow, type Chip } from "./chip-row";

type CtaBandProps = {
  heading: string;
  accent?: string;
  body?: string;
  related?: Chip[];
};

/**
 * Short closing band above the footer: an "ask our AI" prompt and links to
 * related pages. (The footer itself carries the main "Bring us the problem"
 * call to action, so this stays quiet.)
 */
function CtaBand({ heading, accent = "Ask our AI.", body = "Get an instant answer about services, timelines or pricing, then talk to the team.", related = [] }: CtaBandProps) {
  return (
    <section>
      <div className="page-col">
        <div className="reveal grid gap-8 border-t border-white/[0.09] py-14 md:grid-cols-[1.3fr_1fr] md:items-end md:py-16">
          <div>
            <h2 className="!text-[clamp(1.8rem,1.2rem+1.8vw,2.7rem)]">
              {heading} <span className="xp-accent">{accent}</span>
            </h2>
            <p className="mt-3 max-w-lg">{body}</p>
          </div>
          <div className="md:justify-self-end">
            <AskAiButton />
          </div>
          {related.length ? <ChipRow label="Related" items={related} className="md:col-span-2" /> : null}
        </div>
      </div>
    </section>
  );
}

export { CtaBand };
