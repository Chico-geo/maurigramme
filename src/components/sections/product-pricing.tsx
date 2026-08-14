import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { formatPrice } from "@/lib/format-price";
import { Section, SectionHeader } from "@/components/sections/section";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

export function ProductPricing({
  product,
  locale,
  dict,
}: {
  product: SoftwareProduct;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="pricing" className="bg-surface-raised">
      <SectionHeader label={dict.software.pricingLabel} title={product.name} />

      <Reveal delay={0.1} className="mt-10 max-w-md">
        <Card variant="outlined" padding="lg">
          <p className="font-mono text-4xl text-accent-premium">
            {formatPrice(product.price, locale)}
          </p>
          <dl className="mt-5 space-y-2.5 text-sm text-text-muted">
            <div className="flex justify-between gap-4">
              <dt>{dict.software.licenseLabel}</dt>
              <dd className="text-text-primary">
                {dict.software.licenseTypes[product.licenseType]}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{dict.software.durationLabel}</dt>
              <dd className="text-text-primary">
                {dict.software.durations[product.duration]}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{dict.software.availabilityLabel}</dt>
              <dd className="text-text-primary">
                {dict.software.availability[product.availability]}
              </dd>
            </div>
          </dl>

          {product.availability === "in-stock" ? (
            <WhatsAppButton
              locale={locale}
              context={{ type: "softwarePurchase", name: product.name }}
              size="lg"
              magnetic
              className="mt-7 w-full"
            >
              {dict.software.buyNow}
            </WhatsAppButton>
          ) : (
            <WhatsAppButton
              locale={locale}
              context={{ type: "softwareInquiry", name: product.name }}
              size="lg"
              variant="technical"
              className="mt-7 w-full"
            >
              {dict.software.inquireWhatsapp}
            </WhatsAppButton>
          )}
        </Card>
      </Reveal>
    </Section>
  );
}
