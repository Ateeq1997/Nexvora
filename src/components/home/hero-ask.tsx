"use client";

import * as React from "react";
import { ArrowUp, Sparkles } from "lucide-react";

import { openChat } from "@/lib/chat-events";

const PROMPTS = [
  "I need a Shopify store that sells",
  "Build me an AI chatbot",
  "How do I rank on Google?",
];

/** AI-first hero input: whatever the visitor types opens the live assistant. */
function HeroAsk() {
  const [value, setValue] = React.useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const question = value.trim();
    openChat(question || undefined);
    setValue("");
  };

  return (
    <div className="w-full max-w-xl">
      <form
        onSubmit={submit}
        className="group glass relative flex items-center gap-2 rounded-2xl p-1.5 pl-4 transition-colors focus-within:border-[#5ee2ff]/50 focus-within:shadow-[0_0_0_4px_rgb(94_226_255/0.08),0_20px_60px_-20px_rgb(79_125_255/0.6)]"
      >
        <Sparkles className="text-accent size-4 shrink-0" aria-hidden="true" />
        <label htmlFor="hero-ask" className="sr-only">
          Ask our AI assistant about your project
        </label>
        <input
          id="hero-ask"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={500}
          autoComplete="off"
          placeholder="Ask our AI what your business needs…"
          className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none sm:text-base"
        />
        <button
          type="submit"
          aria-label="Ask AI"
          className="text-ink flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[image:var(--grad-brand)] px-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 sm:px-4"
        >
          <span className="hidden sm:inline">Ask AI</span>
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => openChat(prompt)}
            className="text-text-muted hover:text-text-primary rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-xs transition-colors hover:border-[#5ee2ff]/40"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}

export { HeroAsk };
