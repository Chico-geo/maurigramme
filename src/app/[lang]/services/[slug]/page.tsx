import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { services } from "@/content/services";
import { faqHeading } from "@/content/homepage";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

import { ServiceHero } from "@/components/sections/service-hero";
import { ServiceFeatures } from "@/components/sections/service-features";
import { Process } from "@/components/sections/process";
import { ServicePackages } from "@/components/sections/service-packages";
import { ServiceRelatedWork } from "@/components/sections/service-related-work";
import { ServiceFaq } from "@/components/sections/service-faq";
import { ServiceCta } from "@/components/sections/service-cta";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.map((service) => ({ lang: locale, slug: service.slug })),
  );
}

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/[lang]/services/[slug]">,
): Promise<Metadata> {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) return {};
  const service = findService(slug);
  if (!service) return {};

  const dict = await getDictionaryFor(locale);
  return {
    title: `${service.title} — ${dict.meta.siteName}`,
    description: service.summary,
  };
}

export default async function ServicePage(props: PageProps<"/[lang]/services/[slug]">) {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) notFound();

  const service = findService(slug);
  if (!service) notFound();

  const dict = await getDictionaryFor(locale);

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <ServiceHero service={service} locale={locale} dict={dict} />
        <ServiceFeatures service={service} label={dict.services.featuresLabel} />
        <Process label={dict.services.processLabel} />
        <ServicePackages service={service} dict={dict} />
        <ServiceRelatedWork service={service} locale={locale} dict={dict} />
        <ServiceFaq
          label={dict.services.faqLabel}
          title={faqHeading.title}
          body={faqHeading.body}
        />
        <ServiceCta service={service} dict={dict} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppButton label={dict.cta.whatsapp} />
    </>
  );
}
