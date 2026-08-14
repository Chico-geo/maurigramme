import Link from "next/link";
import type { Locale } from "@/i18n/config";
import {
  portfolioCategoryLabels,
  type PortfolioItem,
} from "@/content/showcase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

/**
 * Editorial showcase. The asymmetric span map is already in place, so real
 * work drops into the same grid without a layout rewrite (see ADR-022).
 */
const spanClasses = {
  wide: "sm:col-span-2",
  tall: "row-span-2",
  standard: "",
} as const;

const gridClasses =
  "grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

/** The span map the real work will land in, used to draw the empty grid. */
const ghostSpans = [
  "wide",
  "standard",
  "tall",
  "standard",
  "standard",
] as const;

export function PortfolioGrid({
  items,
  locale,
  emptyState,
}: {
  items: readonly PortfolioItem[];
  locale: Locale;
  emptyState: {
    title: string;
    body: string;
    cta?: string;
    href?: string;
    /**
     * Placeholder marker. Supplied only when the grid is empty because no work
     * exists yet — a filter that matched nothing is a *result*, not a
     * placeholder, and must not be badged as one (ADR-009).
     */
    label?: string;
  };
}) {
  if (items.length === 0) {
    return (
      // The absence is drawn as the grid itself rather than as a dashed box in
      // place of it: the frame is built and waiting, which is a truer and more
      // confident statement than an apology in a rectangle. The copy still
      // says plainly that there is no work here yet (ADR-009).
      <div className="relative">
        <div className={gridClasses} aria-hidden="true">
          {ghostSpans.map((span, i) => (
            <div
              key={i}
              className={`rounded-lg border border-border-subtle/70 bg-surface-overlay/25 ${spanClasses[span]}`}
            />
          ))}
        </div>

        {/* Sits over the ghost cells, which are pure texture. The gradient
            keeps the lower cells from competing with the copy. */}
        <div className="absolute inset-0 grid place-items-center bg-linear-to-b from-transparent via-surface-base/75 to-surface-base/95 px-6">
          <Reveal className="max-w-xl text-center">
            {emptyState.label && (
              <Badge variant="placeholder">{emptyState.label}</Badge>
            )}
            <h3 className="mt-5 text-2xl font-semibold">{emptyState.title}</h3>
            <p className="mt-4 text-base text-text-muted">{emptyState.body}</p>

            {emptyState.cta && emptyState.href && (
              <Button asChild variant="outline" className="mt-8">
                <Link href={emptyState.href}>{emptyState.cta}</Link>
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <RevealGroup className={gridClasses}>
      {items.map(({ slug, title, category, span }) => (
        <RevealItem key={slug} className={spanClasses[span]}>
          <Link
            href={`/${locale}/portfolio/${slug}`}
            className="group relative flex h-full flex-col justify-end overflow-hidden rounded-lg border border-border-subtle bg-surface-overlay p-6 transition-colors duration-(--duration-normal) hover:border-border-accent"
          >
            <span className="text-2xs uppercase tracking-[0.18em] text-text-subtle">
              {portfolioCategoryLabels[locale][category]}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{title}</h3>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
