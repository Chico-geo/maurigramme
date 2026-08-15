import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isLocale, localeDirection, locales } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { portfolioItems } from "@/content/showcase";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { WhatsAppServiceCTA } from "@/components/whatsapp/whatsapp-service-cta";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeader } from "@/components/sections/section";
import { AnimatedText } from "@/components/motion/animated-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    portfolioItems.map((item) => ({ lang: locale, slug: item.slug })),
  );
}

function findItem(slug: string) {
  return portfolioItems.find((item) => item.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/[lang]/portfolio/[slug]">,
): Promise<Metadata> {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) return {};
  const item = findItem(slug);
  if (!item) return {};

  return pageMetadata({
    locale,
    path: `/portfolio/${item.slug}`,
    title: item.title,
    description: item.caseStudy?.challenge ?? item.title,
  });
}

export default async function CaseStudyPage(
  props: PageProps<"/[lang]/portfolio/[slug]">,
) {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) notFound();

  const item = findItem(slug);
  if (!item) notFound();

  const dict = await getDictionaryFor(locale);
  const relatedService = item.service
    ? services[locale].find((s) => s.slug === item.service)
    : undefined;
  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;
  const caseStudyParts = item.caseStudy
    ? ([
        [
          "challenge",
          dict.portfolio.caseStudy.challenge,
          item.caseStudy.challenge,
        ],
        [
          "solution",
          dict.portfolio.caseStudy.solution,
          item.caseStudy.solution,
        ],
        ["process", dict.portfolio.caseStudy.process, item.caseStudy.process],
        ["result", dict.portfolio.caseStudy.result, item.caseStudy.result],
      ] as const)
    : [];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.home, path: `/${locale}` },
          { name: dict.nav.portfolio, path: `/${locale}/portfolio` },
          { name: item.title, path: `/${locale}/portfolio/${item.slug}` },
        ])}
      />
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
          <Container>
            <Breadcrumbs
              items={[
                { label: dict.nav.home, href: `/${locale}` },
                { label: dict.nav.portfolio, href: `/${locale}/portfolio` },
                { label: item.title },
              ]}
            />

            <Reveal className="mt-6">
              <Link
                href={`/${locale}/portfolio`}
                className="group inline-flex items-center gap-2 text-sm text-text-subtle transition-colors duration-(--duration-fast) hover:text-text-primary"
              >
                <Back
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
                />
                {dict.portfolio.backToPortfolio}
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <Badge variant="neutral">{item.category}</Badge>
            </Reveal>

            <AnimatedText
              text={item.title}
              as="h1"
              className="mt-5 max-w-3xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
            />
          </Container>
        </section>

        {item.caseStudy && item.caseStudy.gallery.length > 0 && (
          <Section id="gallery" bleed>
            <Container width="wide">
              <RevealGroup className="grid gap-4 sm:grid-cols-2">
                {item.caseStudy.gallery.map((src) => (
                  <RevealItem
                    key={src}
                    className="relative aspect-4/3 overflow-hidden rounded-lg bg-surface-inset"
                  >
                    <Image
                      src={src}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </RevealItem>
                ))}
              </RevealGroup>
            </Container>
          </Section>
        )}

        {caseStudyParts.length > 0 && (
          <Section id="case-study">
            <RevealGroup className="grid gap-10 sm:grid-cols-2">
              {caseStudyParts.map(([key, heading, body]) => (
                <RevealItem key={key}>
                  <h2 className="text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
                    {heading}
                  </h2>
                  <p className="mt-3 text-lg text-text-primary">{body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        )}

        <section className="border-t border-border-subtle py-20 text-center md:py-28">
          <Container>
            <SectionHeader
              align="center"
              label={dict.portfolio.eyebrow}
              title={dict.services.ctaTitle.replace(
                "{service}",
                relatedService?.title ?? item.category,
              )}
              body={dict.services.ctaBody}
            />
            <div className="mt-9">
              <WhatsAppServiceCTA
                locale={locale}
                serviceName={item.title}
                label={dict.cta.whatsapp}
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
