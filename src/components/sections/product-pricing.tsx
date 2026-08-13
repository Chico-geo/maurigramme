import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { whatsappLink, whatsappMessages } from "@/content/site";
import { formatPrice } from "@/lib/format-price";
import { Section, SectionHeader } from "@/components/sections/section";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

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
              <dd className="text-text-primary">{dict.software.licenseTypes[product.licenseType]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{dict.software.durationLabel}</dt>
              <dd className="text-text-primary">{dict.software.durations[product.duration]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{dict.software.availabilityLabel}</dt>
              <dd className="text-text-primary">{dict.software.availability[product.availability]}</dd>
            </div>
          </dl>

          {product.availability === "in-stock" ? (
            <MagneticButton asChild size="lg" className="mt-7 w-full">
              <a
                href={whatsappLink(whatsappMessages.softwarePurchase(product.name))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.software.buyNow}
              </a>
            </MagneticButton>
          ) : (
            <Button asChild size="lg" variant="technical" className="mt-7 w-full">
              <a
                href={whatsappLink(whatsappMessages.softwareInquiry(product.name))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.software.inquireWhatsapp}
              </a>
            </Button>
          )}
        </Card>
      </Reveal>
    </Section>
  );
}
