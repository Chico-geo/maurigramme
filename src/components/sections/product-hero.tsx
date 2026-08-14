import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localeDirection } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { formatPrice } from "@/lib/format-price";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

const availabilityVariant = {
  "in-stock": "success",
  "made-to-order": "warning",
  unavailable: "danger",
} as const;

export function ProductHero({
  product,
  locale,
  dict,
}: {
  product: SoftwareProduct;
  locale: Locale;
  dict: Dictionary;
}) {
  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
      <Container>
        <Reveal>
          <Link
            href={`/${locale}/software`}
            className="group inline-flex items-center gap-2 text-sm text-text-subtle transition-colors duration-(--duration-fast) hover:text-text-primary"
          >
            <Back
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
            />
            {dict.software.backToSoftware}
          </Link>
        </Reveal>

        <div className="mt-8 flex items-start gap-5">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-surface-inset">
            <Image
              src={product.logo}
              alt=""
              fill
              className="object-contain p-2.5"
            />
          </div>
          <div>
            <Reveal>
              <SectionLabel>
                {dict.software.categories[product.category]}
              </SectionLabel>
            </Reveal>
            <AnimatedText
              text={product.name}
              as="h1"
              className="mt-4 max-w-2xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
            />
          </div>
        </div>

        <Reveal delay={0.15} className="mt-7 flex flex-wrap items-center gap-3">
          <Badge variant={availabilityVariant[product.availability]}>
            {dict.software.availability[product.availability]}
          </Badge>
          <Badge variant="neutral">
            {dict.software.version} {product.version}
          </Badge>
          <Badge variant="neutral">
            {dict.software.licenseTypes[product.licenseType]}
          </Badge>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg text-text-muted">
            {product.overview}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <p className="font-mono text-3xl text-accent-premium">
              {formatPrice(product.price, locale)}
            </p>

            {product.availability === "in-stock" ? (
              <WhatsAppButton
                locale={locale}
                context={{ type: "softwarePurchase", name: product.name }}
                size="lg"
                magnetic
              >
                {dict.software.buyNow}
              </WhatsAppButton>
            ) : (
              <WhatsAppButton
                locale={locale}
                context={{ type: "softwareInquiry", name: product.name }}
                size="lg"
                variant="technical"
              >
                {dict.software.inquireWhatsapp}
              </WhatsAppButton>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
