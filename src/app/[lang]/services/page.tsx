import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { ServicesGrid } from "@/components/sections/services-grid";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  if (!isLocale(locale)) return {};
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    path: "/services",
    title: dict.services.title,
    description: dict.services.subtitle,
  });
}

export default async function ServicesPage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary();

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
          <Container>
            <Reveal>
              <SectionLabel>{dict.services.eyebrow}</SectionLabel>
            </Reveal>
            <AnimatedText
              text={dict.services.title}
              as="h1"
              className="mt-5 max-w-2xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg text-text-muted">
                {dict.services.subtitle}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="py-16 md:py-24">
          <Container>
            <ServicesGrid locale={locale} learnMoreLabel={dict.cta.learnMore} />
          </Container>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
