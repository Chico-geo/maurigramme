import type { Dictionary } from "@/i18n/dictionaries";
import type { Service } from "@/content/services";
import { whatsappLink, whatsappMessages } from "@/content/site";
import { Container } from "@/components/layout/container";
import { AnimatedText } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function ServiceCta({
  service,
  dict,
}: {
  service: Service;
  dict: Dictionary;
}) {
  return (
    <section className="border-t border-border-subtle py-20 md:py-28">
      <Container className="text-center">
        <AnimatedText
          text={dict.services.ctaTitle.replace("{service}", service.title)}
          as="h2"
          className="mx-auto max-w-2xl text-3xl font-bold leading-(--lh-tight) md:text-4xl"
        />

        <Reveal delay={0.15}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-muted">
            {dict.services.ctaBody}
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <MagneticButton asChild size="lg" className="mt-9">
            <a
              href={whatsappLink(whatsappMessages.service(service.title))}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.cta.whatsapp}
            </a>
          </MagneticButton>
        </Reveal>
      </Container>
    </section>
  );
}
