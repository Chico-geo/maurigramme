import type { MetadataRoute } from "next";
import { locales, defaultLocale, localeTag, type Locale } from "@/i18n/config";
import { serviceSlugs } from "@/content/services";
import { softwareProducts } from "@/content/software";
import { portfolioItems } from "@/content/showcase";
import { siteUrl } from "@/lib/seo";

/** Every locale's URL for one path, keyed by BCP-47 tag — what `alternates.languages` on a sitemap entry expects. */
function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[localeTag[locale]] = `${siteUrl}/${locale}${path}`;
  }
  languages["x-default"] = `${siteUrl}/${defaultLocale}${path}`;
  return languages;
}

function entry(path: string, priority: number): MetadataRoute.Sitemap {
  return locales.map((locale: Locale) => ({
    url: `${siteUrl}/${locale}${path}`,
    alternates: { languages: languageAlternates(path) },
    priority,
  }));
}

/**
 * Generated from the same content modules the pages themselves render
 * from, so a slug can never exist on a page but be missing here (or vice
 * versa). `/portfolio/[slug]` and `/software/[slug]` entries are empty
 * today because `portfolioItems`/`softwareProducts` are empty (ADR-009,
 * ADR-024, ADR-025) — this fills in on its own once real items exist,
 * with no code change.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("", 1),
    ...entry("/services", 0.8),
    ...entry("/portfolio", 0.8),
    ...entry("/software", 0.8),
    ...entry("/web-development", 0.8),
    ...entry("/request", 0.6),
    ...serviceSlugs.flatMap((slug) => entry(`/services/${slug}`, 0.7)),
    ...portfolioItems.flatMap((item) => entry(`/portfolio/${item.slug}`, 0.6)),
    ...softwareProducts.flatMap((product) => entry(`/software/${product.slug}`, 0.6)),
  ];
}
