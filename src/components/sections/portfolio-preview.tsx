import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  portfolioCategories,
  portfolioEmptyState,
  portfolioItems,
} from "@/content/showcase";
import { Section, SectionHeader } from "@/components/sections/section";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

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
        title="أعمال نصنعها لتُرى، لا لتُحشى في معرض"
        body="نشتغل على الهوية والفيديو والمواقع والموشن. كل مشروع يبدأ من سؤال واحد: ما الذي يجب أن يشعر به من يراه؟"
      />

      <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
        {portfolioCategories.map((category) => (
          <Badge key={category} variant="neutral">
            {category}
          </Badge>
        ))}
      </Reveal>

      <div className="mt-12">
        <PortfolioGrid
          items={portfolioItems}
          locale={locale}
          emptyState={{
            title: portfolioEmptyState.title,
            body: portfolioEmptyState.body,
            cta: portfolioEmptyState.cta,
            href: `/${locale}/contact`,
          }}
        />
      </div>
    </Section>
  );
}
