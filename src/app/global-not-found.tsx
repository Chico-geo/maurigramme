import type { Metadata } from "next";
import Link from "next/link";
import { defaultLocale, localeDirection, localeTag } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { StatusScreen } from "@/components/sections/status-screen";
import { Button } from "@/components/ui/button";
import "./globals.css";

/**
 * 404 for URLs that match no route at all.
 *
 * `[lang]/not-found.tsx` only catches `notFound()` thrown inside a segment
 * that actually matched. Because this app's root layout is
 * `app/[lang]/layout.tsx` — a top-level dynamic segment — an unmatched URL
 * never reaches a layout at all, which is precisely the case Next's docs
 * point at `global-not-found` for. Enabled by `experimental.globalNotFound`
 * in `next.config.ts`.
 *
 * It bypasses the root layout, so the document, the stylesheet and the fonts
 * are all supplied here.
 *
 * There is no locale to read — the URL matched nothing, so there is no
 * `[lang]` segment to trust — so it renders in Arabic, the default locale and
 * the design baseline. In practice `proxy.ts` redirects unprefixed paths to a
 * locale first, so most real 404s land on `[lang]/not-found.tsx` in the
 * visitor's own language; this is the floor beneath that.
 */
export const metadata: Metadata = {
  title: "404 — MAURIGRAMME",
  robots: { index: false, follow: false },
};

export default async function GlobalNotFound() {
  const dict = await getDictionaryFor(defaultLocale);

  return (
    <html
      lang={localeTag[defaultLocale]}
      dir={localeDirection[defaultLocale]}
      className={fontVariables}
    >
      <body>
        <StatusScreen
          code={dict.states.notFoundCode}
          title={dict.states.notFoundTitle}
          body={dict.states.notFoundBody}
        >
          <Button asChild size="lg">
            <Link href={`/${defaultLocale}`}>{dict.states.notFoundHome}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`/${defaultLocale}/services`}>
              {dict.states.notFoundServices}
            </Link>
          </Button>
        </StatusScreen>
      </body>
    </html>
  );
}
