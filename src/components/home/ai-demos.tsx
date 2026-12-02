"use client";

import * as React from "react";
import {
  Bot,
  CalendarCheck,
  Database,
  Mail,
  MessageSquare,
  Mic,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { openChat } from "@/lib/chat-events";
import { cn } from "@/lib/utils";

import { AiPromptDemo } from "./ai-prompt-demo";

type DemoId = "chatbot" | "voice" | "automation";

const TABS: { id: DemoId; label: string; icon: LucideIcon; blurb: string }[] = [
  {
    id: "chatbot",
    label: "AI Chatbot",
    icon: MessageSquare,
    blurb: "Answers questions, qualifies leads and books calls, 24/7.",
  },
  {
    id: "voice",
    label: "Voice Agent",
    icon: Mic,
    blurb: "Picks up every call, understands the caller and takes action.",
  },
  {
    id: "automation",
    label: "Automation",
    icon: Workflow,
    blurb: "Connects your site, inbox and CRM so work moves on its own.",
  },
];

/* ------------------------------- Voice demo ------------------------------- */

const BARS = 32;

function VoiceDemo() {
  return (
    <div className="glow-border w-full max-w-xl rounded-[1.75rem] p-1">
      <div className="rounded-[1.5rem] p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-3">
            <span className="text-ink flex size-10 items-center justify-center rounded-full bg-[image:var(--grad-brand)]">
              <Mic className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-text-primary text-sm font-semibold">
                Incoming call
              </span>
              <span className="text-text-muted text-xs">AI receptionist · 00:42</span>
            </span>
          </span>
          <span className="label-mono flex items-center gap-1.5 !text-[0.62rem] text-emerald-400">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <div aria-hidden="true" className="mt-8 flex h-20 items-center justify-center gap-[3px]">
          {Array.from({ length: BARS }, (_, i) => (
            <span
              key={i}
              className="voice-bar w-1.5 rounded-full bg-[linear-gradient(180deg,#5ee2ff,#9b6bff)]"
              style={{
                animationDelay: `${(i % 8) * -0.13 - (i % 3) * 0.21}s`,
                height: `${30 + ((i * 37) % 70)}%`,
              }}
            />
          ))}
        </div>
        <p className="label-mono text-text-muted mt-4 text-center !text-[0.6rem]">
          Listening · Understanding · Responding
        </p>

        <div className="mt-6 flex flex-col gap-2 text-sm">
          <p className="text-text-secondary w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5 !text-sm">
            &ldquo;Hi, can I book a consultation for Thursday?&rdquo;
          </p>
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-[linear-gradient(100deg,rgb(79_125_255/0.3),rgb(155_107_255/0.3))] px-4 py-2.5 !text-sm text-[#f4f6fb]">
            &ldquo;Of course. I have 11:00 or 15:30 on Thursday. Which suits
            you?&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Automation demo ----------------------------- */

const FLOW: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Mail, title: "New enquiry", detail: "Website form or WhatsApp" },
  { icon: Bot, title: "AI qualifies", detail: "Budget, needs, timeline" },
  { icon: Database, title: "CRM updated", detail: "Lead scored and tagged" },
  { icon: CalendarCheck, title: "Call booked", detail: "Team notified instantly" },
];

function AutomationDemo() {
  return (
    <div className="glow-border w-full max-w-xl rounded-[1.75rem] p-1">
      <ol className="relative flex flex-col gap-3 rounded-[1.5rem] p-6">
        <span
          aria-hidden="true"
          className="flow-line absolute top-12 bottom-12 left-[2.95rem] w-px"
        />
        {FLOW.map((step, i) => {
          const Icon = step.icon;
          return (
            <li
              key={step.title}
              className="flow-step relative flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5"
              style={{ animationDelay: `${i * 0.9}s` }}
            >
              <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#111a2e] text-[#5ee2ff] ring-1 ring-white/10">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex flex-1 flex-col">
                <span className="text-text-primary text-sm font-semibold">{step.title}</span>
                <span className="text-text-muted text-xs">{step.detail}</span>
              </span>
              <span className="label-mono text-text-muted !text-[0.6rem]">0{i + 1}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* --------------------------------- Tabs ----------------------------------- */

function AiDemos() {
  const [active, setActive] = React.useState<DemoId>("chatbot");
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const current = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20">
      <div>
        <div
          role="tablist"
          aria-label="AI demos"
          className="glass inline-flex flex-wrap gap-1 rounded-2xl p-1"
        >
          {TABS.map((tab, index) => {
            const Icon = tab.icon;
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`ai-demo-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="ai-demo-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all",
                  selected
                    ? "text-ink bg-white"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <p key={current.id} className="enter text-text-primary mt-6 max-w-md text-lg font-medium">
          {current.blurb}
        </p>

        <button
          type="button"
          onClick={() => openChat()}
          className="group text-accent mt-6 inline-flex items-center gap-2 text-sm font-semibold"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          <span className="underline decoration-[#5ee2ff]/30 underline-offset-4 group-hover:decoration-[#5ee2ff]">
            Try our real AI assistant now
          </span>
        </button>
      </div>

      <div
        id="ai-demo-panel"
        role="tabpanel"
        aria-labelledby={`ai-demo-tab-${active}`}
        className="flex justify-center lg:justify-end"
      >
        <div key={active} className="enter flex w-full justify-center lg:justify-end">
          {active === "chatbot" ? <AiPromptDemo /> : null}
          {active === "voice" ? <VoiceDemo /> : null}
          {active === "automation" ? <AutomationDemo /> : null}
        </div>
      </div>
    </div>
  );
}

export { AiDemos };
