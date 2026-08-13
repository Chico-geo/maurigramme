import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { finalCta } from "@/content/homepage";
import { whatsappLink, whatsappMessages } from "@/content/site";
import { Container } from "@/components/layout/container";
import { AnimatedText } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { BrandMark } from "@/components/brand/brand-mark";

export function FinalCta({ locale }: { locale: Locale }) {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden border-t border-border-subtle">
      {/* Light pooling at the centre, echoing the hero's key light so the page
          closes on the same note it opened with. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgb(226 199 154 / 0.10), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 20%, transparent 75%)",
        }}
      />

      <Container className="relative text-center">
        <Reveal>
          <BrandMark showHorizon={false} className="mx-auto w-14 opacity-70" />
        </Reveal>

        <AnimatedText
          text={finalCta.headline}
          as="h2"
          className="mx-auto mt-10 max-w-3xl text-4xl font-bold leading-(--lh-tight) md:text-5xl lg:text-6xl"
        />

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-text-muted">
            {finalCta.body}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton asChild size="lg">
              <Link href={`/${locale}/request`}>{finalCta.primary}</Link>
            </MagneticButton>

            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappLink(whatsappMessages.startProject)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {finalCta.whatsapp}
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
