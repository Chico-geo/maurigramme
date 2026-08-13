import { about } from "@/content/homepage";
import { Section } from "@/components/sections/section";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { BrandMark } from "@/components/brand/brand-mark";

export function About() {
  return (
    <Section id="about" className="bg-surface-raised">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>{about.label}</SectionLabel>
          </Reveal>

          <AnimatedText
            text={about.headline}
            as="h2"
            className="mt-5 text-3xl font-bold leading-(--lh-heading) md:text-4xl"
          />

          {about.body.map((paragraph, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-5 text-lg text-text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Parallax distance={30} className="hidden justify-self-center lg:block">
          <BrandMark
            showHorizon={false}
            className="w-56 opacity-90 drop-shadow-[0_20px_50px_rgb(0_0_0/0.6)]"
          />
        </Parallax>
      </div>
    </Section>
  );
}
