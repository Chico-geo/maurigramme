import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { primaryNav } from "@/content/navigation";
import { Container } from "@/components/layout/container";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Wordmark } from "@/components/layout/wordmark";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  // Rendered on the server, so the year is the build/request year, not the
  // visitor's clock — and it never mismatches between server and client.
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border-subtle bg-surface-raised">
      <Container className="py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Wordmark className="text-xl" />
            <p className="mt-4 text-base text-text-muted">{dict.meta.tagline}</p>
          </div>

          <nav aria-label={dict.footer.navigation}>
            <h2 className="text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
              {dict.footer.navigation}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {primaryNav.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`/${locale}${href}`}
                    className="inline-block py-1 text-sm text-text-muted transition-colors duration-(--duration-fast) pointer-coarse:py-3 hover:text-accent-premium"
                  >
                    {dict.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-border-subtle pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-text-subtle">
            © {year} {dict.meta.siteName}. {dict.footer.rights}.
          </p>
          <LanguageSwitcher current={locale} label={dict.common.changeLanguage} />
        </div>
      </Container>
    </footer>
  );
}
