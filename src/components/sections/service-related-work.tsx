import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Service } from "@/content/services";
import { portfolioItems } from "@/content/showcase";
import { Section, SectionHeader } from "@/components/sections/section";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";

export function ServiceRelatedWork({
  service,
  locale,
  dict,
}: {
  service: Service;
  locale: Locale;
  dict: Dictionary;
}) {
  const related = portfolioItems.filter(
    (item) => item.service === service.slug,
  );

  if (!related.length && service.slug !== "web-development") return null;
  return (
    <Section id="related-work">
      <SectionHeader
        label={dict.services.portfolioLabel}
        title={service.title}
      />

      <div className="mt-12">
        <PortfolioGrid
          items={related}
          locale={locale}
          emptyState={{
            label: dict.nav.portfolio,
            title: dict.portfolio.noResultsTitle,
            body: dict.portfolio.noResultsBody,
            cta: dict.cta.request,
            href: `/${locale}/request`,
          }}
        />
      </div>
    </Section>
  );
}
