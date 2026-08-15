"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Check, Globe } from "lucide-react";
import { localeLabel, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * Swaps the locale segment while keeping the reader on the same page.
 * Always real links, so the choice stays crawlable and works without JS.
 *
 * Two shapes, because the two places it appears have opposite constraints:
 *
 * - `compact` (the navbar) collapses to a single control. Laid out inline it
 *   was a globe plus three links — four of the fourteen things competing for
 *   one bar, and in Arabic, where the nav labels are long, enough to push the
 *   whole row onto a second line.
 * - inline (the footer) keeps all three visible. There is room there, and
 *   three visible options are more discoverable than a menu.
 *
 * The compact form is a native `<details>`: it opens without JavaScript, and
 * `<summary>` already carries button semantics and keyboard handling. The only
 * scripting is dismissal — Escape and outside-click — which `<details>` does
 * not do on its own and which a menu is expected to.
 */
export function LanguageSwitcher({
  current,
  label,
  compact = false,
  className,
}: {
  current: Locale;
  label: string;
  compact?: boolean;
  className?: string;
}) {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);

  // pathname is always `/{locale}` or `/{locale}/...` — everything is prefixed.
  const rest = pathname.split("/").slice(2).join("/");
  const href = (locale: Locale) => `/${locale}${rest ? `/${rest}` : ""}`;

  useEffect(() => {
    if (!compact) return;

    const close = (event: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") el.open = false;
        return;
      }
      if (!el.contains(event.target as Node)) el.open = false;
    };

    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [compact]);

  if (!compact) {
    return (
      <nav aria-label={label} className={cn("flex items-center gap-1", className)}>
        <Globe className="size-4 text-text-subtle" aria-hidden="true" />
        {locales.map((locale) => (
          <Link
            key={locale}
            href={href(locale)}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "rounded-sm px-2 py-1 text-sm transition-colors pointer-coarse:py-3",
              "duration-(--duration-fast) ease-(--ease-out-soft)",
              locale === current
                ? "text-accent-premium"
                : "text-text-subtle hover:text-text-primary",
            )}
          >
            {localeLabel[locale]}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <details ref={ref} className={cn("group relative", className)}>
      <summary
        aria-label={label}
        className={cn(
          "flex cursor-pointer list-none items-center gap-2 rounded-md px-2.5 py-2",
          "text-sm text-text-muted transition-colors",
          "duration-(--duration-fast) ease-(--ease-out-soft)",
          "hover:text-text-primary group-open:text-text-primary",
          // Safari still paints its own disclosure triangle without this.
          "[&::-webkit-details-marker]:hidden",
        )}
      >
        <Globe className="size-4" aria-hidden="true" />
        {localeLabel[current]}
      </summary>

      {/* `end-0` not `right-0`: the panel hangs from the control's own
          inline-end edge, so it stays inside the viewport in both directions. */}
      <nav
        aria-label={label}
        className={cn(
          "absolute end-0 top-[calc(100%+0.5rem)] z-(--z-overlay) min-w-40",
          "rounded-md border border-border-subtle bg-surface-overlay p-1",
          "shadow-(--shadow-overlay)",
        )}
      >
        {locales.map((locale) => (
          <Link
            key={locale}
            href={href(locale)}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "flex items-center justify-between gap-3 rounded-sm px-3 py-2 text-sm",
              "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
              locale === current
                ? "text-accent-premium"
                : "text-text-muted hover:bg-surface-inset hover:text-text-primary",
            )}
          >
            {localeLabel[locale]}
            {locale === current && (
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
            )}
          </Link>
        ))}
      </nav>
    </details>
  );
}
