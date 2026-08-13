import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Section } from "@/components/sections/section";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { Button } from "@/components/ui/button";
import { BrowserMockup } from "@/components/sections/browser-mockup";

/**
 * Browser mockup in slight 3D perspective.
 *
 * The chrome is always LTR — a URL bar is a piece of software UI, and Arabic
 * browsers render it left-to-right too. Mirroring it would be wrong, which is
 * why this is one of the few places `dir="ltr"` is set explicitly.
 */
export function WebDevelopment({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="web-development">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionLabel>{dict.nav.webDevelopment}</SectionLabel>
          </Reveal>

          <AnimatedText
            text={dict.webDevelopment.title}
            as="h2"
            className="mt-5 text-3xl font-bold md:text-4xl"
          />

          <Reveal delay={0.1}>
            <p className="mt-5 text-lg text-text-muted">{dict.webDevelopment.subtitle}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-8 space-y-3">
              {[
                "أداء مضبوط ومقاس بمعايير Core Web Vitals",
                "تصميم يبدأ من الهاتف ويتوسّع للشاشات الكبيرة",
                "دعم كامل للعربية واتجاه الكتابة من اليمين",
                "لوحة تحكم تديرها بنفسك دون خبرة تقنية",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-text-muted">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-pill bg-accent-technical"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <Button asChild size="lg" className="mt-10">
              <Link href={`/${locale}/request`}>{dict.cta.start}</Link>
            </Button>
          </Reveal>
        </div>

        <Parallax distance={26} className="[perspective:1400px]">
          <div className="transition-transform duration-(--duration-slow) ease-(--ease-out-expo) [transform:rotateY(-6deg)_rotateX(3deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] motion-reduce:transform-none motion-reduce:transition-none">
            <BrowserMockup dict={dict} />
          </div>
        </Parallax>
      </div>
    </Section>
  );
}
