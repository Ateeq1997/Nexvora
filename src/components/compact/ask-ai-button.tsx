"use client";

import { Sparkles } from "lucide-react";

import { CTAButton } from "@/components/ui/cta-button";
import { openChat } from "@/lib/chat-events";

/** Secondary action that opens the site-wide AI assistant. */
function AskAiButton({ question, label = "Ask our AI" }: { question?: string; label?: string }) {
  return (
    <CTAButton
      type="button"
      variant="secondary"
      className="px-7 py-3.5"
      trackingLabel="Ask AI button"
      onClick={() => openChat(question)}
    >
      <Sparkles aria-hidden="true" />
      {label}
    </CTAButton>
  );
}

export { AskAiButton };
