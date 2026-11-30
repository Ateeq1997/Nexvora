import { buildLlmsTxt } from "@/lib/llms";

// Generated once at build time from the site's own content data.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
