import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { primaryNav } from "@/content/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Wordmark } from "@/components/layout/wordmark";

/**
 * Server component: only the drawer and the locale links need the client.
 * Keeping the shell on the server means the nav costs almost nothing in JS.
 */
export function Navbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = primaryNav.map(({ key, href }) => ({
    href: `/${locale}${href}`,
    label: dict.nav[key],
  }));

  return (
    <header className="sticky top-0 z-(--z-nav) border-b border-border-subtle bg-surface-base/85 backdrop-blur-md">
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

        {/* Eight items in Arabic need real room; below xl they move into the
            drawer rather than being crushed or wrapped. */}
        <nav aria-label={dict.footer.navigation} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {items.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded-md px-3 py-2 text-sm text-text-muted transition-colors duration-(--duration-fast) ease-(--ease-out-soft) hover:text-text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher
            current={locale}
            label={dict.common.changeLanguage}
            className="hidden md:flex"
          />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href={`/${locale}/request`}>{dict.cta.request}</Link>
          </Button>
          <div className="xl:hidden">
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
    </header>
  );
}
