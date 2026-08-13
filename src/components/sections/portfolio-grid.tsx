import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { PortfolioItem } from "@/content/showcase";
import { EmptyState } from "@/components/sections/empty-state";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/**
 * Editorial showcase. The asymmetric span map is already in place, so real
 * work drops into the same grid without a layout rewrite (see ADR-022).
 */
const spanClasses = {
  wide: "sm:col-span-2",
  tall: "row-span-2",
  standard: "",
} as const;

export function PortfolioGrid({
  items,
  locale,
  emptyState,
}: {
  items: readonly PortfolioItem[];
  locale: Locale;
  emptyState: { title: string; body: string; cta?: string; href?: string };
}) {
  if (items.length === 0) {
    return (
      <EmptyState
        title={emptyState.title}
        body={emptyState.body}
        cta={emptyState.cta}
        href={emptyState.href}
      />
    );
  }

  return (
    <RevealGroup className="grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ slug, title, category, span }) => (
        <RevealItem key={slug} className={spanClasses[span]}>
          <Link
            href={`/${locale}/portfolio/${slug}`}
            className="group relative flex h-full flex-col justify-end overflow-hidden rounded-lg border border-border-subtle bg-surface-overlay p-6 transition-colors duration-(--duration-normal) hover:border-border-accent"
          >
            <span className="text-2xs uppercase tracking-[0.18em] text-text-subtle">
              {category}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{title}</h3>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
