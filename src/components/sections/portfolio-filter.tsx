import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/config";
import {
  portfolioCategoryLabels,
  type PortfolioCategory,
} from "@/content/showcase";

/**
 * Real links, not buttons with `onClick` — the filter is shareable and
 * crawlable, and works without JavaScript. `active` comes from the page's
 * `searchParams`, so this stays a Server Component.
 */
export function PortfolioFilter({
  locale,
  categories,
  active,
  allLabel,
  filterLabel,
}: {
  locale: Locale;
  categories: readonly PortfolioCategory[];
  active: string | undefined;
  allLabel: string;
  filterLabel: string;
}) {
  const pill = (isActive: boolean) =>
    cn(
      "inline-flex items-center rounded-pill px-4 py-2 text-sm font-medium",
      "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
      "pointer-coarse:py-3",
      isActive
        ? "bg-accent-premium text-text-on-accent"
        : "bg-surface-inset text-text-muted hover:text-text-primary",
    );

  return (
    <nav aria-label={filterLabel}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href={`/${locale}/portfolio`}
            aria-current={!active ? "true" : undefined}
            className={pill(!active)}
          >
            {allLabel}
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`/${locale}/portfolio?category=${encodeURIComponent(category)}`}
              aria-current={active === category ? "true" : undefined}
              className={pill(active === category)}
            >
              {portfolioCategoryLabels[locale][category]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
