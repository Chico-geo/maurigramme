import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { isLocale, locales } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { serviceSlugs, services } from "@/content/services";
import { faqHeading } from "@/content/homepage";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/structured-data";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";

import { ServiceHero } from "@/components/sections/service-hero";
import { ServiceFeatures } from "@/components/sections/service-features";
import { Process } from "@/components/sections/process";
import { ServicePackages } from "@/components/sections/service-packages";
import { ServiceRelatedWork } from "@/components/sections/service-related-work";
import { ServiceFaq } from "@/components/sections/service-faq";
import { ServiceCta } from "@/components/sections/service-cta";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({ lang: locale, slug })),
  );
}

function findService(slug: string, locale: Locale) {
  return services[locale].find((service) => service.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/[lang]/services/[slug]">,
): Promise<Metadata> {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) return {};
  const service = findService(slug, locale);
  if (!service) return {};

  return pageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.summary,
  });
}

export default async function ServicePage(
  props: PageProps<"/[lang]/services/[slug]">,
) {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) notFound();

  const service = findService(slug, locale);
  if (!service) notFound();

  const dict = await getDictionaryFor(locale);

  return (
    <>
      <JsonLd data={serviceSchema({ service, locale })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.home, path: `/${locale}` },
          { name: dict.nav.services, path: `/${locale}/services` },
          { name: service.title, path: `/${locale}/services/${service.slug}` },
        ])}
      />
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <Container className="pt-8">
          <Breadcrumbs
            items={[
              { label: dict.nav.home, href: `/${locale}` },
              { label: dict.nav.services, href: `/${locale}/services` },
              { label: service.title },
            ]}
          />
        </Container>
        <ServiceHero service={service} locale={locale} dict={dict} />
        <ServiceFeatures
          service={service}
          label={dict.services.featuresLabel}
        />
        <Process locale={locale} label={dict.services.processLabel} />
        <ServicePackages locale={locale} service={service} dict={dict} />
        <ServiceRelatedWork service={service} locale={locale} dict={dict} />
        <ServiceFaq
          locale={locale}
          label={dict.services.faqLabel}
          title={faqHeading[locale].title}
          body={faqHeading[locale].body}
        />
        <ServiceCta locale={locale} service={service} dict={dict} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
