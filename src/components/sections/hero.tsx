import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localeDirection } from "@/i18n/config";
import { hero } from "@/content/homepage";
import { Container } from "@/components/layout/container";
import { Hero3D } from "@/components/three/hero-3d";
import { AnimatedText } from "@/components/motion/animated-text";
import { HeroGlassPanels } from "@/components/motion/hero-glass-panels";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Hero({ locale }: { locale: Locale }) {
  // The forward arrow points the way the reader is going, so it flips.
  const Forward = localeDirection[locale] === "rtl" ? ArrowLeft : ArrowRight;
  const copy = hero[locale];
  // Keep the English phrases together on wide screens. Narrow screens
  // collapse the newlines into spaces and let the browser balance the text.
  const headline = locale === "en"
    ? copy.headline.replace(" websites for growing ", " websites\nfor growing\n")
    : copy.headline;

  return (
    <section className="relative isolate flex min-h-[calc(100svh-73px)] xl:min-h-[max(30rem,calc(100svh-73px))] items-center overflow-hidden">
      {/* The 3D object sits behind the copy and is decorative — the headline
          carries the meaning, so the scene needs no accessible name. */}
      <Hero3D className="absolute inset-0 -z-10" />

      {/* Below `xl` the glass cascade is not mounted, so the same idea is
          carried by a still of it instead — one 28KB WebP rather than three
          blurred, composited DOM layers on a phone GPU. `sizes` caps the
          fetch at the width it can actually occupy there. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 xl:hidden">
        <Image
          src="/hero/glass-cascade.webp"
          alt=""
          fill
          sizes="(min-width: 1280px) 0px, 100vw"
          className="object-cover opacity-35"
        />
      </div>

      {/* Scrim: the mark's champagne highlight and #F5F5F5 text would otherwise
          compete. Weighted toward the text side so the object stays visible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_70%_at_50%_60%,rgb(8_8_8/0.72),rgb(8_8_8/0.85))]"
      />

      <HeroGlassPanels locale={locale} dir={localeDirection[locale]} />

      <Container className="relative py-8 sm:py-12 [@media(max-height:650px)]:py-5 [@media(max-height:420px)]:py-2">
        <div className="max-w-[50rem] xl:max-w-[min(61vw,51rem)]">
          <AnimatedText
            text={headline}
            as="h1"
            className="text-balance lg:whitespace-pre-line font-bold leading-(--lh-tight) text-[clamp(2.25rem,10vw,2.75rem)] sm:text-[clamp(3rem,6vw,3.5rem)] lg:text-[clamp(4rem,min(5.5vw,10svh),4.5rem)] 2xl:text-[clamp(4.75rem,min(5.3vw,9svh),5rem)] [@media(max-height:420px)]:text-[2rem]"
          />

          <Reveal delay={0.04}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-primary 2xl:text-[1.25rem] [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:leading-snug">
              {copy.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap items-center gap-3 [@media(max-height:420px)]:[&_a]:min-h-11 [@media(max-height:420px)]:[&_a]:px-3 [@media(max-height:420px)]:[&_a]:text-base [@media(max-height:700px)]:mt-4">
              <MagneticButton asChild size="lg">
                <Link href={`/${locale}/request`}>
                  {copy.secondaryCta}
                  <Forward className="size-5" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}/services`}>{copy.cta}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>

      <Reveal
        delay={0.7}
        className="absolute inset-x-0 bottom-4 hidden justify-center [@media(min-width:768px)_and_(min-height:800px)]:flex"
      >
        <span className="flex flex-col items-center gap-2 text-2xs uppercase tracking-[0.2em] text-text-subtle">
          {copy.scrollHint}
          <span
            aria-hidden="true"
            className="h-8 w-px bg-gradient-to-b from-accent-premium-deep to-transparent"
          />
        </span>
      </Reveal>
    </section>
  );
}
