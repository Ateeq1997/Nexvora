"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

type Prompt = {
  text: string;
  outputs: string[];
};

const PROMPTS: Prompt[] = [
  {
    text: "Build a Shopify store that actually converts",
    outputs: ["Custom Shopify theme", "One-tap checkout", "SEO-ready"],
  },
  {
    text: "Add an AI assistant that answers customers 24/7",
    outputs: ["Trained on your data", "Books appointments", "Hands off to humans"],
  },
  {
    text: "Get my business found on Google and ChatGPT",
    outputs: ["Technical SEO", "Google Business Profile", "AI answer visibility"],
  },
  {
    text: "Launch a fast website for my new brand",
    outputs: ["Brand identity", "Next.js website", "Live in weeks"],
  },
];

const TYPE_MS = 38;
const ERASE_MS = 18;
const HOLD_MS = 2600;

type Phase = "typing" | "done" | "erasing";

/**
 * A mock AI prompt that types a client request and "generates" the matching
 * deliverables. Server-renders the first prompt fully (so there's no layout
 * shift or empty box before hydration), then cycles. Decorative: hidden from
 * screen readers, which get the plain-text summary instead.
 */
function AiPromptDemo() {
  const [index, setIndex] = React.useState(0);
  const [length, setLength] = React.useState(PROMPTS[0].text.length);
  const [phase, setPhase] = React.useState<Phase>("done");

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const prompt = PROMPTS[index];
    let timer: number;

    if (phase === "done") {
      timer = window.setTimeout(() => setPhase("erasing"), HOLD_MS);
    } else if (phase === "erasing") {
      timer =
        length > 0
          ? window.setTimeout(() => setLength((l) => l - 1), ERASE_MS)
          : window.setTimeout(() => {
              setIndex((i) => (i + 1) % PROMPTS.length);
              setPhase("typing");
            }, 250);
    } else {
      timer =
        length < prompt.text.length
          ? window.setTimeout(() => setLength((l) => l + 1), TYPE_MS)
          : window.setTimeout(() => setPhase("done"), 200);
    }

    return () => window.clearTimeout(timer);
  }, [index, length, phase]);

  const prompt = PROMPTS[index];
  const showOutputs = phase === "done";

  return (
    <div className="glow-border relative w-full max-w-2xl rounded-3xl p-1.5 shadow-[var(--shadow-lift)]">
      <p className="sr-only">
        Tell us what you need, for example a Shopify store, an AI assistant,
        better Google rankings or a new brand website, and we will build it.
      </p>

      <div aria-hidden="true" className="rounded-[1.25rem] bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-text-muted flex items-center gap-2 text-xs font-semibold tracking-wide">
            <span className="sheen flex size-6 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#6d28d9,#c026d3,#6d28d9)] text-white">
              <Sparkles className="size-3.5" />
            </span>
            Nexvora AI
          </span>
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#e8e4f6]" />
            <span className="size-2 rounded-full bg-[#e8e4f6]" />
            <span className="size-2 rounded-full bg-[#e8e4f6]" />
          </span>
        </div>

        <div className="mt-4 flex min-h-[3.5rem] items-start gap-3 text-left sm:min-h-0 sm:items-center">
          <p className="text-text-primary flex-1 font-heading text-base leading-snug font-medium sm:text-lg">
            {prompt.text.slice(0, length)}
            <span className="caret bg-accent ml-0.5 inline-block h-5 w-[2px] translate-y-1" />
          </p>
        </div>

        <div className="mt-4 flex min-h-[2rem] flex-wrap gap-2 sm:pr-28">
          {prompt.outputs.map((output, i) => (
            <span
              key={`${index}-${output}`}
              style={{ transitionDelay: showOutputs ? `${i * 120}ms` : "0ms" }}
              className={`border-accent/15 bg-accent/[0.06] text-accent inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                showOutputs ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <Check className="size-3.5" />
              {output}
            </span>
          ))}
        </div>
      </div>

      <Link
        href="/contact"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute right-4 bottom-4 hidden items-center gap-1 rounded-full bg-[linear-gradient(135deg,var(--accent-button-start),var(--accent-button-end))] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgb(109_40_217/0.6)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        Build this
        <ArrowUpRight className="size-3.5" />
      </Link>
    </div>
  );
}

export { AiPromptDemo };
