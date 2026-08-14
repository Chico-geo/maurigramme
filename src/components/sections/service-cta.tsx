import type { Dictionary } from "@/i18n/dictionaries";
import type { Service } from "@/content/services";
import { Container } from "@/components/layout/container";
import { AnimatedText } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppServiceCTA } from "@/components/whatsapp/whatsapp-service-cta";
import type { Locale } from "@/i18n/config";

export function ServiceCta({
  service,
  dict,
  locale,
}: {
  service: Service;
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section className="border-t border-border-subtle py-20 md:py-28">
      <Container className="text-center">
        <AnimatedText
          text={dict.services.ctaTitle.replace("{service}", service.title)}
          as="h2"
          className="mx-auto max-w-2xl text-3xl font-semibold leading-(--lh-tight) md:text-4xl"
        />

        <Reveal delay={0.15}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-muted">
            {dict.services.ctaBody}
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <WhatsAppServiceCTA
            locale={locale}
            serviceName={service.title}
            label={dict.cta.whatsapp}
            className="mt-9"
          />
        </Reveal>
      </Container>
    </section>
  );
}
