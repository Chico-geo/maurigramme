import { connection } from "next/server";
import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { Providers } from "@/components/layout/providers";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { siteUrl } from "@/lib/seo";
import { isLocale, localeDirection, localeTag, locales } from "@/i18n/config";
import "../globals.css";

/**
 * Root layout lives under `[lang]` so the locale is a *root parameter*,
 * readable from any Server Component via `next/root-params` without prop
 * drilling. See docs/architecture.md § Internationalization.
 */

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

/**
 * Fallback only — every route overrides this via `pageMetadata()`
 * (`src/lib/seo.ts`). `metadataBase` is set here once so every page's
 * relative OpenGraph/canonical URLs resolve to an absolute one without
 * repeating `NEXT_PUBLIC_SITE_URL` per route.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MAURIGRAMME",
  description: "MAURIGRAMME digital platform.",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  await connection();
  const locale = await lang();

  // An unknown locale reaching the layout means the proxy matcher let a bad
  // path through. 404 rather than render a half-configured document.
  if (!isLocale(locale)) notFound();

  const dir = localeDirection[locale];
  const dict = await getDictionaryFor(locale);

  return (
    <html
      lang={localeTag[locale]}
      dir={dir}
      data-scroll-behavior="smooth"
      className={fontVariables}
      // Browser extensions inject attributes onto <html> before React
      // hydrates (Grammarly, dark-mode and chat extensions all do it), which
      // React reports as a mismatch we neither caused nor can prevent. This
      // silences attribute diffs on **this element only** — one level deep,
      // not the subtree — so a genuine mismatch anywhere inside still throws.
      suppressHydrationWarning
    >
      <body>
        {/* Scroll-reveal elements are server-rendered at `opacity:0` and are
            only revealed once JavaScript hydrates and IntersectionObserver
            fires. If scripts fail or are blocked, that would leave a blank
            page, so without JS we force them visible. Targets Motion's exact
            inline declaration, which keeps intentional decorative opacity
            (grid overlays, dimmed marks) untouched. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <Providers dir={dir} dismissLabel={dict.common.dismiss}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
