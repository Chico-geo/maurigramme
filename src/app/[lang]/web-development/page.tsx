import type { Metadata } from "next";
import Link from "next/link";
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
import { Parallax } from "@/components/motion/parallax";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { BrowserMockup } from "@/components/sections/browser-mockup";
import { WebPackages } from "@/components/sections/web-packages";
import { FinalCta } from "@/components/sections/final-cta";

export async function generateMetadata(
  props: PageProps<"/[lang]/web-development">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return pageMetadata({
    locale,
    path: "/web-development",
    title: dict.webDevelopment.title,
    description: dict.webDevelopment.subtitle,
  });
}

export default async function WebDevelopmentPage(
  props: PageProps<"/[lang]/web-development">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-24">
          <Container>
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <Reveal>
                  <SectionLabel>{dict.webDevelopment.eyebrow}</SectionLabel>
                </Reveal>

                <AnimatedText
                  text={dict.webDevelopment.title}
                  as="h1"
                  className="mt-5 text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight)"
                />

                <Reveal delay={0.15}>
                  <p className="mt-6 max-w-xl text-lg text-text-muted">
                    {dict.webDevelopment.subtitle}
                  </p>
                </Reveal>

                <Reveal delay={0.25}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <MagneticButton asChild size="lg">
                      <Link href={`/${locale}/request`}>
                        {dict.webDevelopment.startProject}
                      </Link>
                    </MagneticButton>
                    <Button asChild size="lg" variant="outline">
                      <a href="#packages">
                        {dict.webDevelopment.packagesLabel}
                      </a>
                    </Button>
                  </div>
                </Reveal>
              </div>

              <Parallax distance={26} className="[perspective:1400px]">
                <div className="transition-transform duration-(--duration-slow) ease-(--ease-out-expo) [transform:rotateY(-6deg)_rotateX(3deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] motion-reduce:transform-none motion-reduce:transition-none">
                  <BrowserMockup dict={dict} locale={locale} />
                </div>
              </Parallax>
            </div>
          </Container>
        </section>

        <WebPackages locale={locale} dict={dict} />
        <FinalCta locale={locale} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
