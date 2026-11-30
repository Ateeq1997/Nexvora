import { schemaGraph, type SchemaObject } from "@/lib/schema";

type JsonLdProps = {
  /** schema.org nodes, combined into one `@graph` document. */
  nodes: SchemaObject[];
};

/**
 * Renders schema.org nodes as a single JSON-LD `<script>`. `<` is escaped so
 * content containing "</script>" can never break out of the tag.
 */
function JsonLd({ nodes }: JsonLdProps) {
  const json = JSON.stringify(schemaGraph(nodes)).replace(/</g, "\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export { JsonLd };
