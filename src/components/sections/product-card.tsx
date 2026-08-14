import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { formatPrice } from "@/lib/format-price";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

const availabilityVariant = {
  "in-stock": "success",
  "made-to-order": "warning",
  unavailable: "danger",
} as const;

export function ProductCard({
  product,
  locale,
  dict,
}: {
  product: SoftwareProduct;
  locale: Locale;
  dict: Dictionary;
}) {
  const detailHref = `/${locale}/software/${product.slug}`;

  return (
    <Card
      variant="outlined"
      padding="none"
      className="flex h-full flex-col overflow-hidden"
    >
      <Link href={detailHref} className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-surface-inset">
            <Image
              src={product.logo}
              alt=""
              fill
              className="object-contain p-1.5"
            />
          </div>
          <Badge variant={availabilityVariant[product.availability]}>
            {dict.software.availability[product.availability]}
          </Badge>
        </div>

        <CardTitle className="mt-4">{product.name}</CardTitle>
        <p className="mt-1 text-sm text-text-subtle">
          {dict.software.categories[product.category]} · {dict.software.version}{" "}
          {product.version}
        </p>

        <dl className="mt-4 space-y-1.5 text-sm text-text-muted">
          <div className="flex justify-between gap-4">
            <dt>{dict.software.licenseLabel}</dt>
            <dd>{dict.software.licenseTypes[product.licenseType]}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{dict.software.durationLabel}</dt>
            <dd>{dict.software.durations[product.duration]}</dd>
          </div>
        </dl>

        <p className="mt-5 font-mono text-xl text-accent-premium">
          {formatPrice(product.price, locale)}
        </p>
      </Link>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-border-subtle p-4">
        <Button asChild size="sm" variant="outline" className="flex-1">
          <Link href={detailHref}>{dict.software.viewDetails}</Link>
        </Button>
        {/* "Buy now" implies immediate availability — offering it on stock we
            do not have would be exactly the kind of dead-end button the spec
            forbids, so unavailable/made-to-order items go straight to a
            WhatsApp inquiry instead. */}
        {product.availability === "in-stock" ? (
          <WhatsAppButton
            locale={locale}
            context={{ type: "softwarePurchase", name: product.name }}
            size="sm"
            variant="primary"
            className="flex-1"
          >
            {dict.software.buyNow}
          </WhatsAppButton>
        ) : (
          <WhatsAppButton
            locale={locale}
            context={{ type: "softwareInquiry", name: product.name }}
            size="sm"
            variant="technical"
            className="flex-1"
          >
            {dict.software.inquireWhatsapp}
          </WhatsAppButton>
        )}
      </div>
    </Card>
  );
}
