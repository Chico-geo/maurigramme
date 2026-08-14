import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StatusScreen } from "@/components/sections/status-screen";
import { Button } from "@/components/ui/button";

/**
 * 404.
 *
 * Wrapped in the real navbar and footer rather than left as a bare screen: a
 * visitor who lands here by a stale link should be one click from anywhere,
 * not stranded on a page whose only exit is the back button.
 *
 * `proxy.ts` prefixes every path with a locale before it reaches the router,
 * so `lang()` is a valid locale in practice — the fallback covers the case
 * where this boundary renders without the segment resolved.
 */
export default async function NotFound() {
  const resolved = await lang();
  const locale = isLocale(resolved) ? resolved : defaultLocale;
  const dict = await getDictionaryFor(locale);

  return (
    <>
      <Navbar locale={locale} dict={dict} />

      <StatusScreen
        code={dict.states.notFoundCode}
        title={dict.states.notFoundTitle}
        body={dict.states.notFoundBody}
      >
        <Button asChild size="lg">
          <Link href={`/${locale}`}>{dict.states.notFoundHome}</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={`/${locale}/services`}>
            {dict.states.notFoundServices}
          </Link>
        </Button>
      </StatusScreen>

      <Footer locale={locale} dict={dict} />
    </>
  );
}
