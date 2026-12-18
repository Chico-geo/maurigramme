import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import {
  portfolioCategories,
  portfolioEmptyState,
  portfolioItems,
} from "@/content/showcase";
import { pageMetadata } from "@/lib/seo";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { PortfolioFilter } from "@/components/sections/portfolio-filter";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { sections } from "@/content/homepage";

export async function generateMetadata(
  props: PageProps<"/[lang]/portfolio">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return pageMetadata({
    locale,
    path: "/portfolio",
    title: dict.portfolio.title,
    description: dict.portfolio.subtitle,
  });
}

export default async function PortfolioPage(
  props: PageProps<"/[lang]/portfolio">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionaryFor(locale);
  const { category } = await props.searchParams;
  const active = typeof category === "string" ? category : undefined;

  // An unknown category value falls back to "all" rather than showing a
  // false empty state — a stale or hand-edited URL should not look broken.
  const isKnownCategory =
    active !== undefined &&
    portfolioCategories.includes(
      active as (typeof portfolioCategories)[number],
    );
  const filtered = isKnownCategory
    ? portfolioItems.filter((item) => item.category === active)
    : portfolioItems;

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
          <Container>
            <Reveal>
              <SectionLabel>{dict.portfolio.eyebrow}</SectionLabel>
            </Reveal>
            <AnimatedText
              text={dict.portfolio.title}
              as="h1"
              className="mt-5 max-w-2xl text-4xl font-bold leading-(--lh-tight) md:text-5xl lg:text-6xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg text-text-muted">
                {dict.portfolio.subtitle}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="py-16 md:py-24">
          <Container>
            {portfolioItems.length > 0 && <PortfolioFilter
              locale={locale}
              categories={portfolioCategories}
              active={isKnownCategory ? active : undefined}
              allLabel={dict.portfolio.filterAll}
              filterLabel={dict.portfolio.filterLabel}
            />}

            <div className="mt-10">
              <PortfolioGrid
                items={filtered}
                locale={locale}
                emptyState={
                  // Two different absences. Nothing published yet is a
                  // placeholder and is badged as one; a filter that matched
                  // nothing is a result, and telling a visitor "coming soon"
                  // when they simply picked a category is misleading.
                  portfolioItems.length === 0
                    ? {
                        title: portfolioEmptyState[locale].title,
                        body: portfolioEmptyState[locale].body,
                        cta: portfolioEmptyState[locale].cta,
                        href: `/${locale}/request`,
                        label: sections[locale].placeholderBadge,
                      }
                    : {
                        title: dict.portfolio.noResultsTitle,
                        body: dict.portfolio.noResultsBody,
                        cta: dict.cta.request,
                        href: `/${locale}/request`,
                      }
                }
              />
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
