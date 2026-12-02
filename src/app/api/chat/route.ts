import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

import { siteConfig } from "@/data/site";
import { buildLlmsFullTxt } from "@/lib/llms";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "claude-opus-5-5";

/* -------------------------------------------------------------------------- */
/*  Request validation                                                         */
/* -------------------------------------------------------------------------- */

const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(24),
});

/* -------------------------------------------------------------------------- */
/*  Best-effort rate limiting                                                  */
/* -------------------------------------------------------------------------- */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 30;

/**
 * In-memory, per-instance limit (resets on cold start and is not shared
 * across serverless instances). Good enough to stop casual abuse; swap for a
 * shared store such as Upstash Redis before heavy traffic.
 */
const requestTimestampsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestTimestampsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  const limited = recent.length >= RATE_LIMIT_MAX_REQUESTS;
  if (!limited) recent.push(now);
  requestTimestampsByIp.set(ip, recent);
  return limited;
}

function getClientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  );
}

/* -------------------------------------------------------------------------- */
/*  System prompt                                                              */
/* -------------------------------------------------------------------------- */

// Built once per instance. The knowledge base comes from the same data that
// renders the site (via llms-full.txt), so the assistant never drifts from
// the pages. Kept byte-stable so prompt caching hits on every request.
const SYSTEM_PROMPT = `You are the AI assistant on the ${siteConfig.name} website. ${siteConfig.name} is a digital agency that builds websites, Shopify and WordPress stores, web and mobile apps and AI solutions, and grows them with SEO and digital marketing.

Your job is to help visitors understand what ${siteConfig.name} offers, answer their questions, and guide people with a project toward a free discovery call.

How to answer:
- Keep replies short and conversational: two to four sentences, or a few short bullet points when listing things. Visitors read this in a small chat window.
- Answer only from the knowledge base below. If something isn't covered (exact prices, timelines for a specific project, availability), say the team will confirm it on a free discovery call rather than guessing.
- When it helps, link to the relevant page using Markdown links with the full URLs from the knowledge base.
- When a visitor describes a project, suggest the services that fit, then invite them to book a free discovery call at ${siteConfig.url}/contact or email ${siteConfig.email}.
- Stay on topic. For unrelated requests, briefly say you can help with questions about ${siteConfig.name} and its services.
- Never invent clients, case studies, statistics or guarantees.

<knowledge_base>
${buildLlmsFullTxt()}
</knowledge_base>`;

const FALLBACK_REPLY = `Sorry, I can't help with that one. For anything about your project, the team is happy to talk: ${siteConfig.url}/contact`;

/* -------------------------------------------------------------------------- */
/*  Handler                                                                    */
/* -------------------------------------------------------------------------- */

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "The AI assistant is not configured yet." },
      { status: 503 }
    );
  }

  if (isRateLimited(getClientIp(request))) {
    return Response.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success || parsed.data.messages[0].role !== "user") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 2048,
      // Chat replies are short Q&A: low effort keeps them fast and cheap.
      output_config: { effort: "low" },
      // If a safety classifier declines, the API retries on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [
        {
          type: "text",
          text: SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: parsed.data.messages,
    },
    { signal: request.signal }
  );

  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      try {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            sentText = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const message = await stream.finalMessage();
        if (message.stop_reason === "refusal" && !sentText) {
          controller.enqueue(encoder.encode(FALLBACK_REPLY));
        }
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) {
          console.error("[chat] Claude rate limit reached");
        } else if (error instanceof Anthropic.APIError) {
          console.error(`[chat] Claude API error ${error.status}:`, error.message);
        } else if (!request.signal.aborted) {
          console.error("[chat] stream failed:", error);
        }
        if (!request.signal.aborted) {
          controller.enqueue(
            encoder.encode(
              sentText
                ? "\n\n(Connection interrupted. Please try again.)"
                : "Sorry, I'm having trouble right now. Please try again in a moment."
            )
          );
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
