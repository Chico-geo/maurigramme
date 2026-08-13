import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

/**
 * Dictionaries are lazily imported so only the active locale's messages are
 * ever loaded, and only on the server. Adding a locale means adding a key here
 * and to `locales` in `@/i18n/config` — omit one and the indexed access in
 * `getDictionaryFor` stops compiling.
 *
 * No `satisfies` clause here: it contextually types the arrow functions and
 * collapses `Dictionary` to `unknown`.
 */
const dictionaries = {
  ar: () => import("./dictionaries/ar.json").then((m) => m.default),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

/**
 * The shape every locale file must satisfy. `ar` is the source of truth;
 * structural parity across locales is asserted by test in Phase 17.
 */
export type Dictionary = Awaited<ReturnType<typeof dictionaries.ar>>;

/**
 * Resolve the dictionary for an explicit locale.
 *
 * Use this wherever `next/root-params` is unavailable — Server Actions, Route
 * Handlers, and `generateStaticParams` callbacks that iterate locales.
 */
export async function getDictionaryFor(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]() as Promise<Dictionary>;
}

/**
 * Resolve the dictionary for the current request's locale.
 *
 * Server Components only — `next/root-params` throws in Client Components,
 * Server Actions and Route Handlers. Reach for `getDictionaryFor` there.
 */
export async function getDictionary(): Promise<Dictionary> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return getDictionaryFor(locale);
}
