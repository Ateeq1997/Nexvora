import * as React from "react";

/**
 * Renders the small subset of Markdown the assistant uses (paragraphs,
 * "- " bullets, **bold** and [links](url)) as React nodes. No HTML is ever
 * injected, so model output can't smuggle markup into the page.
 */

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

function safeHref(href: string): string | null {
  if (href.startsWith("/")) return href;
  try {
    const url = new URL(href);
    return url.protocol === "https:" || url.protocol === "http:" || url.protocol === "mailto:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="text-text-primary font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const href = safeHref(link[2]);
      if (!href) return link[1];
      const external = !href.startsWith("/");
      return (
        <a
          key={key}
          href={href}
          className="text-accent underline decoration-[#5ee2ff]/40 underline-offset-2 hover:decoration-[#5ee2ff]"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

function ChatMarkdown({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);

  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split("\n");
        const isList = lines.every((line) => /^\s*[-*•]\s+/.test(line));
        if (isList) {
          return (
            <ul key={b} className="my-1.5 flex list-none flex-col gap-1">
              {lines.map((line, l) => (
                <li key={l} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent mt-[0.1rem]">
                    ▸
                  </span>
                  <span>{renderInline(line.replace(/^\s*[-*•]\s+/, ""), `${b}-${l}`)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={b} className="my-1.5 [color:inherit] text-sm leading-relaxed first:mt-0 last:mb-0">
            {lines.map((line, l) => (
              <React.Fragment key={l}>
                {l > 0 ? <br /> : null}
                {renderInline(line, `${b}-${l}`)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

export { ChatMarkdown };
