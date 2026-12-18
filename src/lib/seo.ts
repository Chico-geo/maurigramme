import type { Metadata } from "next";
import { locales, localeTag, defaultLocale, type Locale } from "@/i18n/config";
import { site } from "@/content/site";

/** No trailing slash — every builder below appends its own leading slash. */
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
// Ignore the retired team alias while allowing a future custom domain.
export const siteUrl = !configuredOrigin || configuredOrigin === "https://maurigramme-chico-s-projects13.vercel.app"
  ? "https://maurigramme-delta.vercel.app"
  : configuredOrigin;

/** `ar-MR` → `ar_MR`, matching OpenGraph's locale format. */
function ogLocale(locale: Locale): string {
  return localeTag[locale].replace("-", "_");
}

/**
 * Every route's `generateMetadata` composes through this instead of
 * hand-rolling canonical URLs and hreflang alternates per page — the kind
 * of thing that is trivial to get right once and easy to silently omit on
 * the fifteenth new route. `path` is everything after the locale segment
 * (e.g. `/services/brand-identity`, or `""` for a locale root); this
 * function is the only place that knows how a path becomes a full URL for
 * all three locales at once.
 */
export function pageMetadata({
  locale,
  path,
  title: pageTitle,
  description,
  noIndex = false,
}: {
  locale: Locale;
  path: string;
  /** The page's own title, without the site name — this function appends it. */
  title: string;
  description: string;
  /** For internal verification routes (`/brand`, `/design`) — real content is always indexed. */
  noIndex?: boolean;
}): Metadata {
  const title = pageTitle === site.name ? site.name : `${pageTitle} — ${site.name}`;

  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[localeTag[l]] = `${siteUrl}/${l}${path}`;
  }
  languages["x-default"] = `${siteUrl}/${defaultLocale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}${path}`,
      siteName: site.name,
      locale: ogLocale(locale),
      alternateLocale: locales.filter((l) => l !== locale).map(ogLocale),
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
