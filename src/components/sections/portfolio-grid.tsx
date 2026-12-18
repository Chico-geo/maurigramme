import Link from "next/link";
import type { Locale } from "@/i18n/config";
import {
  portfolioCategoryLabels,
  type PortfolioItem,
} from "@/content/showcase";
import { Button } from "@/components/ui/button";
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

const gridClasses =
  "grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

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
  if (items.length === 0 && emptyState.label) {
    const [type, summary, visit, start] = {
      ar: [
        "موقع شخصي · ثلاث لغات",
        "موقع لمريم أحمد المامي، تقنيّة سامية في الصيانة الصناعية. يجمع مسارها المهني ومشروعها وشهاداتها وسيرتها الذاتية في صفحة واحدة بالعربية والفرنسية والإنجليزية.",
        "زيارة الموقع",
        "ابدأ مشروعك",
      ],
      fr: [
        "Portfolio · Trois langues",
        "Le parcours de Mariem Ahmed El Mamy, technicienne supérieure en maintenance industrielle, réuni sur une page avec son projet, ses certifications et son CV en accès direct. Navigation en français, arabe et anglais.",
        "Voir le site",
        "Démarrer un projet",
      ],
      en: [
        "Personal website · Three languages",
        "A portfolio for an industrial maintenance specialist brings her project, certifications and downloadable CV together with navigation in French, Arabic and English.",
        "Visit live site",
        "Start a project",
      ],
    }[locale];
    return (
      <article className="grid items-center gap-7 rounded-lg border border-border-strong bg-surface-base p-5 sm:p-9 lg:grid-cols-[1fr_1.4fr]">
        <div
          aria-hidden="true"
          className="grid min-h-44 place-items-center rounded-lg bg-[radial-gradient(ellipse_at_bottom_left,#125344,#0c1412_75%)] py-10 text-6xl font-bold tracking-tight text-accent-premium"
          dir="ltr"
        >
          MEM
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-accent-premium">{type}</p>
          <h3 className="mt-3 text-2xl font-semibold" dir="auto">
            Mariem Ahmed El Mamy
          </h3>
          <p className="my-5 max-w-xl text-base text-text-muted">{summary}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a
                href="https://mariem-el-mamy-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {visit} ↗
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/${locale}/request`}>{start}</Link>
            </Button>
          </div>
        </div>
      </article>
    );
  }
  if (!items.length) return <p>{emptyState.title}</p>;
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
