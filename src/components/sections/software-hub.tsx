import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { softwareEmptyState, softwareProducts } from "@/content/software";
import { formatPrice } from "@/lib/format-price";
import { Section, SectionHeader } from "@/components/sections/section";
import { EmptyState } from "@/components/sections/empty-state";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sections } from "@/content/homepage";

export function SoftwareHub({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="software" className="bg-surface-raised">
      <SectionHeader
        label={dict.nav.software}
        title={dict.software.title}
        body={dict.software.subtitle}
      />

      {/* Stated up front, not buried: this is a legal position, and it is also
          the reason the catalogue is empty rather than full of cheap keys. */}
      <Reveal delay={0.1} className="mt-8">
        <p className="inline-flex max-w-xl items-start gap-3 rounded-md border border-border-subtle bg-surface-base p-4 text-sm text-text-muted">
          <ShieldCheck
            className="mt-0.5 size-5 shrink-0 text-accent-technical"
            aria-hidden="true"
          />
          {dict.software.legalNotice}
        </p>
      </Reveal>

      <div className="mt-12">
        {softwareProducts.length === 0 ? (
          <EmptyState
            variant="quiet"
            title={softwareEmptyState[locale].title}
            body={softwareEmptyState[locale].body}
            cta={softwareEmptyState[locale].cta}
            href={`/${locale}/request`}
            label={sections[locale].comingSoonBadge}
          />
        ) : (
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {softwareProducts.map((product) => (
              <RevealItem key={product.slug}>
                <Link href={`/${locale}/software/${product.slug}`}>
                  <Card variant="outlined" interactive className="h-full">
                    <Badge variant="technical">
                      {dict.software.categories[product.category]}
                    </Badge>
                    <CardTitle className="mt-4">{product.name}</CardTitle>
                    <dl className="mt-4 space-y-1.5 text-sm text-text-muted">
                      <div className="flex justify-between gap-4">
                        <dt>{dict.software.licenseLabel}</dt>
                        <dd>
                          {dict.software.licenseTypes[product.licenseType]}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>{dict.software.durationLabel}</dt>
                        <dd>{dict.software.durations[product.duration]}</dd>
                      </div>
                    </dl>
                    <p className="mt-5 font-mono text-lg text-accent-premium">
                      {formatPrice(product.price, locale)}
                    </p>
                  </Card>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </Section>
  );
}
