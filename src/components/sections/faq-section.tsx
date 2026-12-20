import { CompactSection } from "@/components/compact/compact-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs as siteFaqs } from "@/data/faqs";
import type { Faq } from "@/types/faqs";

type FaqSectionProps = {
  faqs?: Faq[];
  eyebrow?: string;
  title?: string;
  className?: string;
};

/** Editorial FAQ: hairline accordion in the page column. */
function FaqSection({ faqs = siteFaqs, eyebrow = "FAQ", title = "Frequently Asked Questions", className }: FaqSectionProps) {
  const words = title.split(" ");
  const cut = Math.max(1, words.length - 1);
  return (
    <CompactSection
      eyebrow={eyebrow}
      className={className}
      title={
        <>
          {words.slice(0, cut).join(" ")} <span className="xp-accent">{words.slice(cut).join(" ")}</span>
        </>
      }
    >
      <Accordion type="single" collapsible className="reveal w-full max-w-3xl border-t border-white/[0.09]">
        {faqs.map((faq, i) => (
          <AccordionItem key={faq.question} value={`faq-${i}`} className="border-white/[0.09]">
            <AccordionTrigger className="py-5 text-left font-sans text-base font-medium text-[#eef1f8] hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            {/* forceMount keeps every answer in the server-rendered HTML,
                so search engines and AI crawlers can read it and it
                matches the page's FAQPage structured data. */}
            <AccordionContent forceMount className="text-text-secondary pb-5 text-[0.95rem] leading-relaxed">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </CompactSection>
  );
}

export { FaqSection };
