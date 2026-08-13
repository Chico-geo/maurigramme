import { localeTag, type Locale } from "@/i18n/config";

/** MRU (Mauritanian ouguiya) has no minor unit in everyday use. */
export function formatPrice(amount: number, locale: Locale) {
  return new Intl.NumberFormat(localeTag[locale], {
    style: "currency",
    currency: "MRU",
    maximumFractionDigits: 0,
  }).format(amount);
}
