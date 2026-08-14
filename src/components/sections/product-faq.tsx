import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { Section, SectionHeader } from "@/components/sections/section";
import { Reveal } from "@/components/motion/reveal";
import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ProductFaq({
  product,
  dict,
}: {
  product: SoftwareProduct;
  dict: Dictionary;
}) {
  if (product.faq.length === 0) return null;

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[24rem_1fr] lg:gap-20">
        <SectionHeader label={dict.software.faqLabel} title={product.name} />

        <Reveal delay={0.1}>
          <AccordionRoot
            type="single"
            collapsible
            className="border-t border-border-subtle"
          >
            {product.faq.map(({ question, answer }, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{question}</AccordionTrigger>
                <AccordionContent>{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </AccordionRoot>
        </Reveal>
      </div>
    </Section>
  );
}
