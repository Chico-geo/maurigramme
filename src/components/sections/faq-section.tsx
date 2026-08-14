import type { Locale } from "@/i18n/config";
import { faq, faqHeading } from "@/content/homepage";
import { Section, SectionHeader } from "@/components/sections/section";
import { Reveal } from "@/components/motion/reveal";
import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  const heading = faqHeading[locale];
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[24rem_1fr] lg:gap-20">
        <SectionHeader
          label={label}
          title={heading.title}
          body={heading.body}
        />

        <Reveal delay={0.1}>
          {/* `collapsible` so a visitor can close the one they opened —
              forcing a panel to stay open is a small but real annoyance. */}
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
