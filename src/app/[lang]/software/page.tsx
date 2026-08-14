import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { softwareEmptyState, softwareProducts } from "@/content/software";
import {
  parseSoftwareQuery,
  filterAndSortProducts,
} from "@/lib/filter-software";
import { pageMetadata } from "@/lib/seo";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { EmptyState } from "@/components/sections/empty-state";
import { SoftwareFilters } from "@/components/sections/software-filters";
import { ProductCard } from "@/components/sections/product-card";
import { sections } from "@/content/homepage";

export async function generateMetadata(
  props: PageProps<"/[lang]/software">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return pageMetadata({
    locale,
    path: "/software",
    title: dict.software.title,
    description: dict.software.subtitle,
  });
}

export default async function SoftwarePage(
  props: PageProps<"/[lang]/software">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionaryFor(locale);
  const rawParams = await props.searchParams;
  const query = parseSoftwareQuery(rawParams);
  const results = filterAndSortProducts(softwareProducts, query);
  const isFiltered = Object.values(query).some((v) => v !== undefined);

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
          <Container>
            <Reveal>
              <SectionLabel>{dict.software.eyebrow}</SectionLabel>
            </Reveal>
            <AnimatedText
              text={dict.software.title}
              as="h1"
              className="mt-5 max-w-2xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg text-text-muted">
                {dict.software.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-8">
              <p className="inline-flex max-w-xl items-start gap-3 rounded-md border border-border-subtle bg-surface-base p-4 text-sm text-text-muted">
                <ShieldCheck
                  className="mt-0.5 size-5 shrink-0 text-accent-technical"
                  aria-hidden="true"
                />
                {dict.software.legalNotice}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="py-16 md:py-24">
          <Container>
            {softwareProducts.length === 0 ? (
              <EmptyState
                title={softwareEmptyState[locale].title}
                body={softwareEmptyState[locale].body}
                cta={softwareEmptyState[locale].cta}
                href={`/${locale}/contact`}
                label={sections[locale].comingSoonBadge}
              />
            ) : (
              <>
                <SoftwareFilters locale={locale} dict={dict} query={query} />

                <div className="mt-10">
                  {results.length === 0 ? (
                    <EmptyState
                      title={dict.software.noResultsTitle}
                      body={dict.software.noResultsBody}
                      cta={isFiltered ? dict.software.clearFilters : undefined}
                      href={isFiltered ? `/${locale}/software` : undefined}
                    />
                  ) : (
                    <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {results.map((product) => (
                        <RevealItem key={product.slug}>
                          <ProductCard
                            product={product}
                            locale={locale}
                            dict={dict}
                          />
                        </RevealItem>
                      ))}
                    </RevealGroup>
                  )}
                </div>
              </>
            )}
          </Container>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
