import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { webPackages } from "@/content/web-development";
import { formatPrice } from "@/lib/format-price";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Card, CardTitle } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

/**
 * No final price has been supplied by the client — `startingPrice` is
 * optional per tier (ADR-026, extending ADR-023). When set, the tier shows
 * "يبدأ من [price]"; when absent, it shows a quote CTA instead of a number.
 */
export function WebPackages({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="packages" className="bg-surface-raised">
      <SectionHeader
        label={dict.webDevelopment.packagesLabel}
        title={dict.webDevelopment.packagesTitle}
        body={dict.webDevelopment.packagesBody}
      />

      <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-4">
        {webPackages[locale].map(({ tier, startingPrice, features }) => {
          const tierName = dict.webDevelopment.tiers[tier];

          return (
            <RevealItem key={tier}>
              <Card
                variant={tier === "professional" ? "outlined" : "raised"}
                padding="lg"
                className={
                  tier === "professional"
                    ? "h-full border-accent-premium"
                    : "h-full"
                }
              >
                <CardTitle>{tierName}</CardTitle>

                <p className="mt-3 font-mono text-lg text-accent-premium">
                  {startingPrice !== undefined
                    ? `${dict.webDevelopment.startingFrom} ${formatPrice(startingPrice, locale)}`
                    : dict.webDevelopment.contactForPrice}
                </p>

                <ul className="mt-6 space-y-3">
                  {features.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-primary"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-accent-technical"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  locale={locale}
                  context={{
                    type: "service",
                    name: `${dict.nav.webDevelopment} — ${tierName}`,
                  }}
                  variant={tier === "professional" ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  {dict.webDevelopment.getQuote}
                </WhatsAppButton>
              </Card>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
