import type { Locale } from "@/i18n/config";
import { about } from "@/content/homepage";
import { Section } from "@/components/sections/section";
import { SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { BrandMark } from "@/components/brand/brand-mark";

export function About({ locale }: { locale: Locale }) {
  const copy = about[locale];
  return (
    <Section id="about" className="bg-surface-raised">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>{copy.label}</SectionLabel>
          </Reveal>

          {/* Quiet rise, matching `SectionHeader` â€” the word cascade is an
              `h1` device (and the closing CTA's bookend), not a section one. */}
          <Reveal delay={0.04}>
            <h2 className="mt-5 text-3xl font-semibold leading-(--lh-heading) md:text-4xl">
              {copy.headline}
            </h2>
          </Reveal>

          {copy.body.map((paragraph, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-5 text-lg text-text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Parallax distance={30} className="hidden justify-self-center lg:block">
          <BrandMark className="w-56 opacity-90 drop-shadow-[0_20px_50px_rgb(0_0_0/0.6)]" />
        </Parallax>
      </div>
    </Section>
  );
}
