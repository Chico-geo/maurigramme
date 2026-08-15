import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { RequestForm } from "@/components/sections/request-form";

export async function generateMetadata(
  props: PageProps<"/[lang]/request">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return pageMetadata({
    locale,
    path: "/request",
    title: dict.request.title,
    description: dict.request.subtitle,
  });
}

export default async function RequestPage(props: PageProps<"/[lang]/request">) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="py-16 md:py-24">
          <Container width="content">
            <div className="text-center">
              <Reveal>
                <SectionLabel>{dict.request.eyebrow}</SectionLabel>
              </Reveal>
              <AnimatedText
                text={dict.request.title}
                as="h1"
                className="mx-auto mt-5 max-w-xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
              />
              <Reveal delay={0.15}>
                <p className="mx-auto mt-5 max-w-md text-lg text-text-muted">
                  {dict.request.subtitle}
                </p>
              </Reveal>
            </div>

            <div className="mt-14">
              <RequestForm dict={dict} locale={locale} />
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
