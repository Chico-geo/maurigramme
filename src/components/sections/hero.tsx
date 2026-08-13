import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localeDirection } from "@/i18n/config";
import { hero } from "@/content/homepage";
import { Container } from "@/components/layout/container";
import { Hero3D } from "@/components/three/hero-3d";
import { AnimatedText } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Hero({ locale }: { locale: Locale }) {
  // The forward arrow points the way the reader is going, so it flips.
  const Forward = localeDirection[locale] === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden">
      {/* The 3D object sits behind the copy and is decorative — the headline
          carries the meaning, so the scene needs no accessible name. */}
      <Hero3D className="absolute inset-0 -z-10" />

      {/* Scrim: the mark's champagne highlight and #F5F5F5 text would otherwise
          compete. Weighted toward the text side so the object stays visible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_70%_at_50%_60%,rgb(8_8_8/0.35),rgb(8_8_8/0.85))]"
      />

      <Container className="relative py-28">
        <div className="max-w-3xl">
          <AnimatedText
            text={hero.headline}
            as="h1"
            className="text-4xl font-bold leading-(--lh-tight) sm:text-5xl lg:text-6xl"
          />

          <Reveal delay={0.25}>
            <p className="mt-7 max-w-xl text-lg text-text-muted md:text-xl">
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.38}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton asChild size="lg">
                <Link href={`/${locale}/services`}>
                  {hero.cta}
                  <Forward className="size-5" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}/request`}>{hero.secondaryCta}</Link>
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
          {hero.scrollHint}
          <span
            aria-hidden="true"
            className="h-8 w-px bg-gradient-to-b from-accent-premium-deep to-transparent"
          />
        </span>
      </Reveal>
    </section>
  );
}
