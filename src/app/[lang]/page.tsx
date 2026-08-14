import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary, getDictionaryFor } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { organizationSchema } from "@/lib/structured-data";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";

import { sections } from "@/content/homepage";
import { Hero } from "@/components/sections/hero";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { ServicesOverview } from "@/components/sections/services-overview";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { WebDevelopment } from "@/components/sections/web-development";
import { SoftwareHub } from "@/components/sections/software-hub";
import { Process } from "@/components/sections/process";
import { WhyMaurigramme } from "@/components/sections/why-maurigramme";
import { Testimonials } from "@/components/sections/testimonials";
import { About } from "@/components/sections/about";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export async function generateMetadata(
  props: PageProps<"/[lang]">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  // No fully-localized homepage subtitle exists yet — `content/homepage.ts`'s hero
  // copy is Arabic-only (roadmap.md "Open dependencies": FR/EN copy not supplied).
  // `dict.meta.tagline` is the one string translated in all three locales.
  return pageMetadata({
    locale,
    path: "",
    title: dict.meta.tagline,
    description: dict.meta.tagline,
  });
}

export default async function HomePage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary();

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <SmoothScroll />
      {/* The homepage opens on a full-bleed 3D hero, so the bar starts
          transparent and resolves on scroll — see `SiteHeader`. */}
      <Navbar locale={locale} dict={dict} overlay />

      <main id="main">
        <Hero locale={locale} />
        <TrustIndicators locale={locale} />
        <ServicesOverview locale={locale} dict={dict} />
        <PortfolioPreview locale={locale} dict={dict} />
        <WebDevelopment locale={locale} dict={dict} />
        <SoftwareHub locale={locale} dict={dict} />
        <Process locale={locale} label={sections[locale].process.label} />
        <WhyMaurigramme locale={locale} />
        <Testimonials locale={locale} />
        <About locale={locale} />
        <FaqSection locale={locale} label={dict.nav.faq} />
        <FinalCta locale={locale} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
