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

  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden">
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

      <Container className="relative pt-20 pb-28 md:py-28">
        {/* Stays at `3xl` even as the type grows: from `xl` up, the inline-end
            half of the frame belongs to the glass cascade, so a wider copy
            column would collide with it rather than fill empty space. */}
        <div className="max-w-3xl">
          {/* `text-7xl` exists in the scale for exactly this — "120, hero, xl
              screens" — and was never wired up, so the headline topped out at
              88px. On a 1440+ canvas that left the copy floating inside a
              third of the frame while the 3D object carried the composition
              alone; at display scale the message holds the frame instead. */}
          <AnimatedText
            text={copy.headline}
            as="h1"
            className="text-[clamp(2rem,10vw,3rem)] font-bold leading-(--lh-tight) sm:text-5xl lg:text-6xl xl:text-7xl"
          />

          <Reveal delay={0.04}>
            <p className="mt-6 max-w-xl text-lg text-text-primary md:text-xl">
              {copy.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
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
        className="absolute inset-x-0 bottom-8 flex justify-center"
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
