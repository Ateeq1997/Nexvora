"use client";

import * as React from "react";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";

import { siteConfig } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { OPEN_CHAT_EVENT, type OpenChatDetail } from "@/lib/chat-events";
import { cn } from "@/lib/utils";

import { ChatMarkdown } from "./chat-markdown";

type ChatMessage = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "maxnet-chat";
const MAX_HISTORY = 20;

const GREETING = `Hi! I'm the ${siteConfig.name} AI assistant. Ask me about websites, Shopify stores, AI chatbots, SEO or anything else we do.`;

const SUGGESTIONS = [
  "What services do you offer?",
  "I need a Shopify store",
  "Can you build me an AI chatbot?",
  "How does a project start?",
];

const OFFLINE_REPLY = `Our AI assistant is offline right now. You can reach the team at [our contact page](/contact) or ${siteConfig.email}.`;

function loadHistory(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return Array.isArray(parsed) ? parsed.slice(-MAX_HISTORY) : [];
  } catch {
    return [];
  }
}

function saveHistory(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_HISTORY)));
  } catch {
    // Storage unavailable (private mode): the chat still works for this page.
  }
}

/** Site-wide AI assistant: floating launcher + streaming chat panel. */
function AiChat() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [pending, setPending] = React.useState(false);

  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const messagesRef = React.useRef<ChatMessage[]>([]);
  messagesRef.current = messages;

  // History is restored the first time the panel opens (sessionStorage is
  // browser-only, so it can't seed the initial server-rendered state).
  const historyLoadedRef = React.useRef(false);

  const openPanel = React.useCallback(() => {
    if (!historyLoadedRef.current) {
      historyLoadedRef.current = true;
      const history = loadHistory();
      messagesRef.current = history;
      setMessages(history);
    }
    setOpen(true);
  }, []);

  React.useEffect(() => {
    if (historyLoadedRef.current && !pending) saveHistory(messages);
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, pending]);

  React.useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = React.useCallback(async (text: string) => {
    const content = text.trim().slice(0, 2000);
    if (!content || abortRef.current) return;

    const history: ChatMessage[] = [
      ...messagesRef.current,
      { role: "user" as const, content },
    ].slice(-MAX_HISTORY);
    // The API requires the conversation to start with a user turn.
    while (history.length && history[0].role !== "user") history.shift();

    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setPending(true);
    trackEvent("ai_chat_message", { label: "AI chat" });

    const controller = new AbortController();
    abortRef.current = controller;

    const write = (reply: string) =>
      setMessages((current) => {
        const next = [...current];
        next[next.length - 1] = { role: "assistant", content: reply };
        return next;
      });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        write(response.status === 503 ? OFFLINE_REPLY : data?.error ?? OFFLINE_REPLY);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        write(reply);
      }
      if (!reply.trim()) write(OFFLINE_REPLY);
    } catch {
      if (!controller.signal.aborted) write(OFFLINE_REPLY);
    } finally {
      abortRef.current = null;
      setPending(false);
    }
  }, []);

  // Open from anywhere on the site (e.g. the hero ask bar).
  React.useEffect(() => {
    const onOpen = (event: Event) => {
      const { message } = (event as CustomEvent<OpenChatDetail>).detail ?? {};
      openPanel();
      if (message) void send(message);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, [openPanel, send]);

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    inputRef.current?.focus();
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openPanel())}
        aria-expanded={open}
        aria-controls="ai-chat-panel"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className={cn(
          "chat-launcher fixed right-4 bottom-20 z-50 flex h-11 items-center gap-2.5 border border-white/15 bg-[#070a12]/80 px-4 font-mono text-[0.68rem] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-md transition-colors hover:border-[#5ee2ff]/60 sm:right-8 sm:bottom-24 print:hidden",
          open && "max-sm:hidden"
        )}
      >
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5ee2ff]/80" />
          <span className="relative inline-flex size-2 rounded-full bg-[#5ee2ff]" />
        </span>
        {open ? <X className="size-3.5" aria-hidden="true" /> : <Sparkles className="size-3.5 text-[#5ee2ff]" aria-hidden="true" />}
        <span>{open ? "Close" : "Ask AI"}</span>
      </button>

      <div
        id="ai-chat-panel"
        role="dialog"
        aria-modal="false"
        aria-label={`${siteConfig.name} AI assistant`}
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className="fixed inset-x-2 top-2 bottom-2 z-[72] flex flex-col overflow-hidden border border-white/10 bg-[#080b14]/95 shadow-[0_40px_120px_-30px_rgb(79_125_255/0.6)] backdrop-blur-2xl sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-40 sm:h-[min(600px,calc(100svh-12rem))] sm:w-[400px] print:hidden"
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span className="text-ink flex size-9 items-center justify-center bg-[image:var(--grad-brand)] text-xs font-bold">
              AI
            </span>
            <div className="flex flex-col">
              <span className="font-heading text-text-primary text-sm font-semibold">
                {siteConfig.name} AI
              </span>
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-400" />
                Online, replies instantly
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {messages.length ? (
              <button
                type="button"
                onClick={reset}
                aria-label="Start a new conversation"
                className="text-text-muted hover:text-text-primary flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/5"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
              className="text-text-muted hover:text-text-primary flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/5"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          aria-live="polite"
          aria-busy={pending}
          className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-5"
        >
          <div className="text-text-secondary w-fit max-w-[88%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5 text-sm leading-relaxed">
            {GREETING}
          </div>

          {messages.length === 0 ? (
            <div className="mt-1 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void send(suggestion)}
                  className="text-text-secondary hover:text-text-primary rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#5ee2ff]/40"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          ) : null}

          {messages.map((message, index) =>
            message.role === "user" ? (
              <div
                key={index}
                className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-[#1b2440] px-4 py-2.5 text-sm leading-relaxed text-[#f4f6fb]"
              >
                {message.content}
              </div>
            ) : (
              <div
                key={index}
                className="text-text-secondary w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5"
              >
                {message.content ? (
                  <ChatMarkdown text={message.content} />
                ) : (
                  <span className="flex gap-1 py-1.5" aria-label="Thinking">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="bg-accent size-1.5 animate-bounce rounded-full"
                        style={{ animationDelay: `${dot * 120}ms` }}
                      />
                    ))}
                  </span>
                )}
              </div>
            )
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t border-white/[0.07] p-3">
          <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 pl-3.5 transition-colors focus-within:border-[#5ee2ff]/50">
            <label htmlFor="ai-chat-input" className="sr-only">
              Message the AI assistant
            </label>
            <textarea
              id="ai-chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={2000}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask anything about your project…"
              className="text-text-primary placeholder:text-text-muted max-h-32 min-h-9 flex-1 resize-none bg-transparent py-2 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label="Send message"
              className="text-ink flex size-9 shrink-0 items-center justify-center rounded-xl bg-white transition-all hover:bg-[#5ee2ff] disabled:opacity-30"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-text-muted mt-2 text-center text-[0.68rem] leading-tight">
            AI can make mistakes. The team confirms every quote.
          </p>
        </form>
      </div>
    </>
  );
}

export { AiChat };
