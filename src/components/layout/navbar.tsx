import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { primaryNav } from "@/content/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { SiteHeader } from "@/components/layout/site-header";
import { Wordmark } from "@/components/layout/wordmark";

/**
 * Server component: only the drawer and the locale links need the client.
 * Keeping the shell on the server means the nav costs almost nothing in JS.
 */
export function Navbar({
  locale,
  dict,
  /** Set on pages that open with a full-bleed hero — see `SiteHeader`. */
  overlay = false,
}: {
  locale: Locale;
  dict: Dictionary;
  overlay?: boolean;
}) {
  const items = primaryNav.map(({ key, href }) => ({
    href: `/${locale}${href}`,
    label: dict.nav[key],
  }));

  return (
    <SiteHeader overlay={overlay}>
      {/* First tab stop on every page. Parked above the viewport rather than
          `sr-only`: that utility leaves a 1px absolutely-positioned box at the
          inline-start edge, which overflows the document in RTL. `fixed` plus
          a vertical translate has no layout footprint in either direction. */}
      <a
        href="#main"
        className="fixed start-4 -top-20 z-(--z-modal) inline-flex min-h-11 items-center rounded-b-md border border-border-strong bg-surface-overlay px-4 py-2 text-sm text-text-primary transition-[top] duration-(--duration-fast) ease-(--ease-out-soft) focus:top-0"
      >
        {dict.common.skipToContent}
      </a>

      <Container className="flex h-18 items-center justify-between gap-6">
        {/* The wordmark is the home link and therefore a real touch target;
            the text alone is only 31px tall, so the box is padded to 44. */}
        <Link
          href={`/${locale}`}
          aria-label={dict.meta.siteName}
          className="inline-flex min-h-11 items-center"
        >
          <Wordmark />
        </Link>

        {/* Eight items in Arabic need real room. `xl` (1280) was not enough
            once the wordmark, the language control and the CTA were also in
            the row — the labels wrapped instead. They move into the drawer up
            to `2xl` (1440) rather than being crushed. */}
        <nav aria-label={dict.footer.navigation} className="hidden 2xl:block">
          <NavLinks items={items} />
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher
            compact
            current={locale}
            label={dict.common.changeLanguage}
            className="hidden md:block"
          />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href={`/${locale}/request`}>{dict.cta.request}</Link>
          </Button>
          <div className="2xl:hidden">
            <MobileNav
              items={items}
              ctaHref={`/${locale}/request`}
              labels={{
                open: dict.common.openMenu,
                menu: dict.common.menu,
                close: dict.common.close,
                cta: dict.cta.start,
              }}
            />
          </div>
        </div>
      </Container>
    </SiteHeader>
  );
}
