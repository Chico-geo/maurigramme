import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { finalCta } from "@/content/homepage";
import { Container } from "@/components/layout/container";
import { AnimatedText } from "@/components/motion/animated-text";
import { AmbientVideo } from "@/components/motion/ambient-video";
import { Reveal } from "@/components/motion/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { BrandMark } from "@/components/brand/brand-mark";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";

/**
 * The closing statement, over a full-bleed looping video.
 *
 * The grid field and the pooled radial light that used to sit here are gone:
 * with real footage behind the copy, they were three depth cues competing for
 * the same job. The video carries it alone now.
 *
 * The scrim is the one thing kept. The footage is a night sky over a band of
 * lit flowers, and that band lands exactly where the buttons sit — bone-white
 * text straight onto it would fail contrast on the bright frames. It is
 * weighted to the bottom, where the light actually is, rather than flattening
 * the whole frame.
 *
 * The footage is graded toward the brand at encode time (see the note in
 * `docs/decisions.md`): the source is navy-and-gold, and the sky is pulled
 * down toward obsidian so the section belongs to the same site as the hero.
 */
export function FinalCta({ locale }: { locale: Locale }) {
  const copy = finalCta[locale];

  return (
    // `#contact` is the nav's contact target: this section is where a visitor
    // who wants to reach us actually lands — the request form and WhatsApp,
    // side by side.
    <section
      id="contact"
      className="relative isolate flex min-h-[88svh] items-center overflow-hidden border-t border-border-subtle"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <AmbientVideo src="/hero/cta-loop.mp4" poster="/hero/cta-poster.webp" />
      </div>

      {/* Bottom-weighted so the sky stays visible and the lit band is knocked
          back under the controls. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(8_8_8/0.55)_0%,rgb(8_8_8/0.45)_35%,rgb(8_8_8/0.82)_100%)]"
      />

      <Container className="relative text-center">
        <Reveal>
          <BrandMark className="mx-auto w-14 opacity-80 drop-shadow-[0_4px_24px_rgb(0_0_0/0.8)]" />
        </Reveal>

        <AnimatedText
          text={copy.headline}
          as="h2"
          className="mx-auto mt-10 max-w-3xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium leading-(--lh-tight) drop-shadow-[0_2px_20px_rgb(0_0_0/0.55)]"
        />

        <Reveal delay={0.2}>
          {/* A step brighter than `text-muted` elsewhere: muted grey is tuned
              for a flat obsidian surface, and this one is moving. */}
          <p className="mx-auto mt-6 max-w-xl text-lg text-bone/85 drop-shadow-[0_1px_12px_rgb(0_0_0/0.6)]">
            {copy.body}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            {/* The primary action keeps its solid brand fill. Two glass panels
                side by side over moving footage would leave the page with no
                fixed point, and this is the one control the section exists
                for — it should not depend on what frame is behind it. */}
            <MagneticButton asChild size="lg">
              <Link href={`/${locale}/request`}>{copy.primary}</Link>
            </MagneticButton>

            <WhatsAppButton
              locale={locale}
              context={{ type: "startProject" }}
              size="lg"
              variant="ghost"
              // `backdrop-blur-md` is a utility rather than part of
              // `.mg-liquid-glass` because Lightning CSS drops a hand-written
              // `backdrop-filter` from `globals.css` — see the note there.
              className="mg-liquid-glass rounded-pill px-8 text-text-primary backdrop-blur-md hover:bg-white/10 hover:text-text-primary"
            >
              {copy.whatsapp}
            </WhatsAppButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
