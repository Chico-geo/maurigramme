import { ProjectReel } from "./project-reel";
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
    const cheikhUrl = "https://cheikh-gaoussou-portfolio.vercel.app/?lang=" + locale;
    const cheikhSummary = {
      en: "Cheikh’s electromechanical engineering portfolio brings together mining projects, field photography and ten Dassault Systèmes certifications in English, French and Arabic.",
      fr: "Le portfolio de Cheikh réunit ses projets en électromécanique, ses photos de terrain et dix certifications Dassault Systèmes en français, en anglais et en arabe.",
      ar: "يعرض موقع الشيخ مشاريعه في الهندسة الكهروميكانيكية وصوره الميدانية وعشر شهادات من داسو سيستام بالعربية والفرنسية والإنجليزية.",
    }[locale];
    return (
      <div className="grid gap-7">
        <article className="grid items-center gap-7 rounded-lg border border-border-strong bg-surface-base p-5 sm:p-9 lg:grid-cols-[1fr_1.4fr]">
          <a
            href={cheikhUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={visit + " · Cheikh Gaoussou"}
            className="relative flex aspect-[16/10] items-center overflow-hidden rounded-lg bg-[#101921] p-5 text-white"
            dir="ltr"
            style={{ backgroundImage: "url(https://cheikh-gaoussou-portfolio.vercel.app/assets/portrait.png), radial-gradient(circle at 75% 45%, #456470, #101921 65%)", backgroundPosition: "right bottom", backgroundSize: "auto 94%, cover", backgroundRepeat: "no-repeat" }}
          >
            <span className="font-bold uppercase leading-tight tracking-tight">
              Cheikh<br />Gaoussou<span className="text-[#88efff]">.</span>
            </span>
          </a>
          <div className="min-w-0">
            <p className="text-sm font-medium text-accent-premium">{type}</p>
            <h3 className="mt-3 text-2xl font-semibold" dir="auto">
              {locale === "ar" ? "الشيخ أمادو گاوسو" : "Cheikh Amadou Gaoussou"}
            </h3>
            <p className="my-5 max-w-xl text-base text-text-muted">{cheikhSummary}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a
                  href={cheikhUrl}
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
        <article className="grid items-center gap-7 rounded-lg border border-border-strong bg-surface-base p-5 sm:p-9 lg:grid-cols-[1fr_1.4fr]">
          <ProjectReel locale={locale} />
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
      </div>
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
