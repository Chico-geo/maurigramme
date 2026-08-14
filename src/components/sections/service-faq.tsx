import type { Locale } from "@/i18n/config";
import { faq } from "@/content/homepage";
import { Section, SectionHeader } from "@/components/sections/section";
import { Reveal } from "@/components/motion/reveal";
import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ServiceFaq({
  label,
  title,
  body,
  locale,
}: {
  label: string;
  title: string;
  body: string;
  locale: Locale;
}) {
  return (
    <Section id="faq" className="bg-surface-raised">
      <div className="grid gap-12 lg:grid-cols-[24rem_1fr] lg:gap-20">
        <SectionHeader label={label} title={title} body={body} />

        <Reveal delay={0.1}>
          <AccordionRoot
            type="single"
            collapsible
            className="border-t border-border-subtle"
          >
            {faq[locale].map(({ question, answer }, i) => (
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
