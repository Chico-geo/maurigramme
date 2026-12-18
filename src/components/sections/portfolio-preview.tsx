import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  portfolioCategories,
  portfolioCategoryLabels,
  portfolioEmptyState,
  portfolioItems,
} from "@/content/showcase";
import { Section, SectionHeader } from "@/components/sections/section";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { sections } from "@/content/homepage";

export function PortfolioPreview({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="portfolio" className="bg-surface-raised">
      <SectionHeader
        label={dict.nav.portfolio}
        title={sections[locale].portfolio.title}
        body={sections[locale].portfolio.body}
      />

      {portfolioItems.length > 0 && <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
        {portfolioCategories.map((category) => (
          <Badge key={category} variant="neutral">
            {portfolioCategoryLabels[locale][category]}
          </Badge>
        ))}
      </Reveal>}

      <div className="mt-7">
        <PortfolioGrid
          items={portfolioItems}
          locale={locale}
          emptyState={{
            title: portfolioEmptyState[locale].title,
            body: portfolioEmptyState[locale].body,
            cta: portfolioEmptyState[locale].cta,
            href: `/${locale}/request`,
            label: sections[locale].placeholderBadge,
          }}
        />
      </div>
    </Section>
  );
}
