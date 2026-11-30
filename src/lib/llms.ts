import { faqs } from "@/data/faqs";
import { getServiceDetail } from "@/data/service-details";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";

/**
 * Builds /llms.txt and /llms-full.txt (https://llmstxt.org): plain Markdown
 * summaries of the site for AI assistants and answer engines. They are
 * generated from the same data as the pages, so they never drift from the
 * site's own content.
 */

const { url } = siteConfig;

function header() {
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} works with clients worldwide. Every engagement starts with a free discovery call, followed by a written proposal with scope, fixed pricing and a timeline.`,
    "",
    "## Contact",
    "",
    `- Website: ${url}`,
    `- Email: ${siteConfig.email}`,
    `- Phone: ${siteConfig.phoneDisplay}`,
    `- Address: ${siteConfig.address}`,
    `- Hours: ${siteConfig.businessHours}`,
    `- Contact form: ${url}/contact`,
  ];
}

export function buildLlmsTxt() {
  const lines = header();

  for (const category of serviceCategories) {
    const categoryUrl = `${url}/services/${category.slug}`;
    lines.push(
      "",
      `## ${category.title}`,
      "",
      category.description,
      "",
      `- [${category.title} services](${categoryUrl}): ${category.tagline}`
    );
    for (const subService of category.subServices) {
      lines.push(
        `- [${subService.title}](${categoryUrl}/${subService.slug}): ${subService.shortDescription}`
      );
    }
  }

  lines.push(
    "",
    "## Company",
    "",
    `- [About ${siteConfig.name}](${url}/about): who we are, how we work and why clients choose us`,
    `- [All services](${url}/services): overview of every service area`,
    `- [Contact](${url}/contact): request a free discovery call and proposal`,
    "",
    "## Optional",
    "",
    `- [Full service details](${url}/llms-full.txt): every service page with what's included, process and FAQs`,
    `- [Privacy Policy](${url}/privacy-policy)`,
    `- [Terms of Service](${url}/terms-of-service)`,
    ""
  );

  return lines.join("\n");
}

export function buildLlmsFullTxt() {
  const lines = header();

  lines.push("", "## Frequently asked questions", "");
  for (const faq of faqs) {
    lines.push(`### ${faq.question}`, "", faq.answer, "");
  }

  for (const category of serviceCategories) {
    const categoryUrl = `${url}/services/${category.slug}`;
    lines.push(
      `## ${category.title}`,
      "",
      `URL: ${categoryUrl}`,
      "",
      ...category.overview.flatMap((paragraph) => [paragraph, ""]),
      `Tools and platforms: ${category.toolsUsed.join(", ")}`,
      ""
    );

    for (const subService of category.subServices) {
      const detail = getServiceDetail(subService.slug);
      lines.push(
        `### ${subService.title}`,
        "",
        `URL: ${categoryUrl}/${subService.slug}`,
        ""
      );
      if (!detail) {
        lines.push(subService.shortDescription, "");
        continue;
      }

      lines.push(
        ...detail.intro.flatMap((paragraph) => [paragraph, ""]),
        "What's included:",
        ...detail.whatsIncluded.map(
          (item) => `- ${item.title}: ${item.description}`
        ),
        "",
        "Process:",
        ...detail.process.map(
          (step) => `${step.step}. ${step.title}: ${step.description}`
        ),
        "",
        `Deliverables: ${detail.deliverables.join("; ")}`,
        `Ideal for: ${detail.idealFor.join("; ")}`,
        `Tools: ${detail.tools.join(", ")}`,
        `Typical turnaround: ${detail.turnaround}`,
        `Engagement model: ${detail.engagementModel}`,
        "",
        "FAQs:",
        ""
      );
      for (const faq of detail.faqs) {
        lines.push(`Q: ${faq.question}`, `A: ${faq.answer}`, "");
      }
    }

    lines.push(`### ${category.title} FAQs`, "");
    for (const faq of category.faqs) {
      lines.push(`Q: ${faq.question}`, `A: ${faq.answer}`, "");
    }
  }

  return lines.join("\n");
}
