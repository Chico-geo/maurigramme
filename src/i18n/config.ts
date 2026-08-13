/**
 * Locale configuration for MAURIGRAMME.
 *
 * Arabic is the default and the design baseline: the site is RTL-first, and
 * `fr` / `en` are LTR variants layered on top. See docs/architecture.md.
 */

export const locales = ["ar", "fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

/** Writing direction per locale. Drives `<html dir>` and logical CSS. */
export const localeDirection: Record<Locale, "rtl" | "ltr"> = {
  ar: "rtl",
  fr: "ltr",
  en: "ltr",
};

/** Native label for each locale, used by the language switcher. */
export const localeLabel: Record<Locale, string> = {
  ar: "العربية",
  fr: "Français",
  en: "English",
};

/**
 * BCP 47 tags for `hreflang`, `Content-Language` and `Intl.*` formatting.
 * Mauritania-specific regions keep number/date formatting locally correct.
 */
export const localeTag: Record<Locale, string> = {
  ar: "ar-MR",
  fr: "fr-MR",
  en: "en",
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
