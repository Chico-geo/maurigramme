import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localeDirection } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Service } from "@/content/services";
import { whatsappLink, whatsappMessages } from "@/content/site";
import { serviceIcons } from "@/components/sections/services-grid";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function ServiceHero({
  service,
  locale,
  dict,
}: {
  service: Service;
  locale: Locale;
  dict: Dictionary;
}) {
  const Icon = serviceIcons[service.icon];
  // The back arrow points the way the reader came from, so it flips.
  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
      <Container>
        <Reveal>
          <Link
            href={`/${locale}/services`}
            className="group inline-flex items-center gap-2 text-sm text-text-subtle transition-colors duration-(--duration-fast) hover:text-text-primary"
          >
            <Back
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
            />
            {dict.services.allServices}
          </Link>
        </Reveal>

        <div className="mt-8 flex items-start gap-5">
          <Icon
            className="mt-1 size-9 shrink-0 text-accent-premium"
            aria-hidden="true"
          />
          <div>
            <Reveal>
              <SectionLabel>{dict.services.eyebrow}</SectionLabel>
            </Reveal>
            <AnimatedText
              text={service.title}
              as="h1"
              className="mt-4 max-w-3xl text-4xl font-bold leading-(--lh-tight) md:text-5xl lg:text-6xl"
            />
          </div>
        </div>

        <Reveal delay={0.15}>
          <p className="mt-7 max-w-2xl text-lg text-text-muted">{service.summary}</p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton asChild size="lg">
              <a
                href={whatsappLink(whatsappMessages.service(service.title))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.cta.whatsapp}
              </a>
            </MagneticButton>
            <Button asChild size="lg" variant="outline">
              <a href="#packages">{dict.services.packagesLabel}</a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
