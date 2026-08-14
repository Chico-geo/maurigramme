import type { Service } from "@/content/services";
import type { SoftwareProduct } from "@/content/software";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

/**
 * schema.org builders. Every field here is a real, already-known fact —
 * never a fabricated rating, review count, or founding date (ADR-009's
 * "no invented content" rule applies just as much to structured data a
 * visitor never sees directly as to visible copy).
 */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    sameAs: [] as string[],
  };
}

export function serviceSchema({ service, locale }: { service: Service; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: site.name, url: siteUrl },
    url: `${siteUrl}/${locale}/services/${service.slug}`,
    areaServed: "MR",
  };
}

export function productSchema({ product, locale }: { product: SoftwareProduct; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.overview,
    url: `${siteUrl}/${locale}/software/${product.slug}`,
    image: `${siteUrl}${product.logo}`,
    offers: {
      "@type": "Offer",
      price: String(product.price),
      priceCurrency: "MRU",
      availability:
        product.availability === "in-stock"
          ? "https://schema.org/InStock"
          : product.availability === "made-to-order"
            ? "https://schema.org/PreOrder"
            : "https://schema.org/OutOfStock",
      url: `${siteUrl}/${locale}/software/${product.slug}`,
    },
  };
}

/** `path` is an absolute site path (e.g. `/ar/services/brand-identity`) — this is the only place a breadcrumb trail's paths become full URLs. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
