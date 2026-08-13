import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { hero } from "@/content/homepage";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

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

export const metadata: Metadata = {
  title: "MAURIGRAMME — نحوّل أفكارك الرقمية إلى واقع",
  description: hero.subtitle,
};

export default async function HomePage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary();

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <Hero locale={locale} />
        <TrustIndicators />
        <ServicesOverview locale={locale} dict={dict} />
        <PortfolioPreview locale={locale} dict={dict} />
        <WebDevelopment locale={locale} dict={dict} />
        <SoftwareHub locale={locale} dict={dict} />
        <Process label="كيف نعمل" />
        <WhyMaurigramme />
        <Testimonials />
        <About />
        <FaqSection label={dict.nav.faq} />
        <FinalCta locale={locale} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppButton label={dict.cta.whatsapp} />
    </>
  );
}
