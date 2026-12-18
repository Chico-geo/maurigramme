import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { primaryNav } from "@/content/navigation";
import { DiamondRule } from "@/components/brand/diamond-rule";
import { Container } from "@/components/layout/container";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Wordmark } from "@/components/layout/wordmark";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

/**
 * The closing statement.
 *
 * Previously a wordmark, a link list and a copyright line — everything a
 * footer needs and nothing a visitor would remember. It now closes the way the
 * page opens: the identity at scale, then the practical links, then the legal
 * line, separated by the same diamond rule the section labels use.
 *
 * `footer.company` was already translated in all three locales and had never
 * been rendered; the nav list now sits under it as a named column rather than
 * floating unlabelled beside the brand.
 *
 * The WhatsApp link is the same channel as the floating button and the closing
 * CTA — not a new one. It belongs here because the footer is where a visitor
 * who read everything and is ready to talk actually looks.
 */
export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  // Rendered on the server, so the year is the build/request year, not the
  // visitor's clock — and it never mismatches between server and client.
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 md:mt-24 border-t border-border-subtle bg-surface-raised">
      <Container className="py-20">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
          <div className="max-w-md">
            {/* Larger than the navbar's lockup: at the top of the page the
                mark identifies, at the bottom it signs off. */}
            <Wordmark className="text-lg sm:text-2xl" />

            <p className="mt-6 text-lg text-text-muted">{dict.meta.tagline}</p>

            <WhatsAppButton
              locale={locale}
              context={{ type: "general" }}
              variant="outline"
              className="mt-8"
            >
              {dict.cta.whatsapp}
            </WhatsAppButton>
          </div>

          <nav aria-label={dict.footer.navigation} className="lg:pt-2">
            <h2 className="inline-flex items-center gap-2.5 text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
              <DiamondRule />
              {dict.footer.company}
            </h2>

            {/* Two columns from `sm` up: eight items in one stack made the
                footer taller than the content it follows. */}
            <ul className="mt-6 grid gap-x-12 gap-y-1 sm:grid-cols-2">
              {primaryNav.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`/${locale}${href}`}
                    className="group inline-flex items-center gap-2 py-1.5 text-sm text-text-muted transition-colors duration-(--duration-fast) pointer-coarse:py-3 hover:text-accent-premium"
                  >
                    {/* Marker grows in from nothing on hover, so the row is
                        marked without the text shifting. */}
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-accent-premium transition-[width] duration-(--duration-normal) ease-(--ease-out-expo) group-hover:w-3"
                    />
                    {dict.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-border-subtle pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-text-subtle">
            © {year} {dict.meta.siteName}. {dict.footer.rights}.
          </p>
          <LanguageSwitcher
            current={locale}
            label={dict.common.changeLanguage}
          />
        </div>
      </Container>
    </footer>
  );
}
