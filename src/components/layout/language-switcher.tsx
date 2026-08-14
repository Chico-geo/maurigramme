"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Globe } from "lucide-react";
import { localeLabel, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * Swaps the locale segment while keeping the reader on the same page.
 * Rendered as real links so the choice is crawlable and works without JS.
 */
export function LanguageSwitcher({
  current,
  label,
  className,
}: {
  current: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();

  // pathname is always `/{locale}` or `/{locale}/...` — everything is prefixed.
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <nav
      aria-label={label}
      className={cn("flex items-center gap-1", className)}
    >
      <Globe className="size-4 text-text-subtle" aria-hidden="true" />
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${rest ? `/${rest}` : ""}`}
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
