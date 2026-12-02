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
    <div className="glow-border relative w-full max-w-xl rounded-[1.75rem] p-1 shadow-[0_40px_90px_-40px_rgb(79_125_255/0.55)]">
      <p className="sr-only">
        Tell us what you need, for example a Shopify store, an AI assistant,
        better Google rankings or a new brand website, and we will build it.
      </p>

      <div aria-hidden="true" className="rounded-[1.5rem] p-5 text-left sm:p-6">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
          <span className="flex items-center gap-3">
            <span className="text-ink flex size-10 items-center justify-center rounded-xl bg-[image:var(--grad-brand)] text-sm font-bold">
              AI
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-text-primary text-sm font-semibold">
                MaxNet Assistant
              </span>
              <span className="text-text-muted text-xs">Project planner</span>
            </span>
          </span>
          <span className="label-mono flex items-center gap-1.5 !text-[0.62rem] text-emerald-400">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <p className="text-text-secondary mt-5 w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5 text-sm">
          What would you like to build?
        </p>

        <div className="mt-3 flex min-h-[3.25rem] justify-end">
          <p className="w-fit max-w-[88%] rounded-2xl rounded-tr-md bg-[#1b2440] px-4 py-2.5 text-sm font-medium text-[#f4f6fb]">
            {prompt.text.slice(0, length)}
            <span className="caret bg-brand ml-0.5 inline-block h-4 w-[2px] translate-y-0.5" />
          </p>
        </div>

        <div className="mt-3 min-h-[5.5rem]">
          <div
            className={`w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-[linear-gradient(100deg,rgb(79_125_255/0.28),rgb(155_107_255/0.28))] px-4 py-3 transition-all duration-500 ${
              showOutputs ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <p className="text-sm font-medium text-[#f4f6fb]">
              Great. Here is your plan:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {prompt.outputs.map((output, i) => (
                <span
                  key={`${index}-${output}`}
                  style={{ transitionDelay: showOutputs ? `${200 + i * 140}ms` : "0ms" }}
                  className={`text-brand inline-flex items-center gap-1 rounded-full border border-[#5ee2ff]/25 bg-[#05070d]/50 px-2.5 py-1 text-xs font-semibold transition-all duration-300 ${
                    showOutputs ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  }`}
                >
                  <Check className="size-3" />
                  {output}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pr-1.5 pl-4">
          <Sparkles className="text-text-muted size-4" />
          <span className="text-text-muted flex-1 text-sm">Describe your project…</span>
          <Link
            href="/contact"
            tabIndex={-1}
            className="text-ink inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
          >
            Build this
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export { AiPromptDemo };
