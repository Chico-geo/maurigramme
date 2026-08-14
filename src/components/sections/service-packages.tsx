import { Check } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Service } from "@/content/services";
import { serviceTiers } from "@/content/services";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Card, CardTitle } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";
import type { Locale } from "@/i18n/config";

/**
 * No price has been supplied by the client (ADR-023). Every tier lists the
 * same real deliverables and differs only in framing — scope of engagement,
 * not invented feature-gating — with a quote request replacing a number.
 */
export function ServicePackages({
  service,
  dict,
  locale,
}: {
  service: Service;
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <Section id="packages" className="bg-surface-raised">
      <SectionHeader
        label={dict.services.packagesLabel}
        title={dict.services.packagesTitle}
        body={dict.services.packagesBody}
      />

      <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
        {serviceTiers.map((tier) => {
          const { name, tagline } = dict.services.tiers[tier];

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
                <CardTitle>{name}</CardTitle>
                <p className="mt-2 text-sm text-text-muted">{tagline}</p>

                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((item) => (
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
                    name: `${service.title} — ${name}`,
                  }}
                  variant={tier === "professional" ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  {dict.services.getQuote}
                </WhatsAppButton>
              </Card>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
