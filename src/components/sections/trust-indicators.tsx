import type { Locale } from "@/i18n/config";
import { trustIndicators } from "@/content/homepage";
import { Container } from "@/components/layout/container";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/**
 * A narrow band directly under the hero. Deliberately not a card grid — four
 * boxes here would repeat the services section that follows immediately.
 * Separated by hairlines instead, so it reads as one continuous statement.
 */
export function TrustIndicators({ locale }: { locale: Locale }) {
  return (
    <section className="border-y border-border-subtle bg-surface-raised">
      <Container>
        <RevealGroup className="grid grid-cols-2 lg:grid-cols-4">
          {trustIndicators[locale].map(({ title, body }, i) => (
            <RevealItem
              key={title}
              className={[
                "px-2 py-8 md:px-6 md:py-10",
                // Hairlines between cells, never on the outer edges.
                i % 2 === 1 ? "border-s border-border-subtle" : "",
                i >= 2 ? "border-t border-border-subtle lg:border-t-0" : "",
                i > 0 ? "lg:border-s lg:border-border-subtle" : "",
              ].join(" ")}
            >
              <h2 className="text-xl font-semibold text-accent-premium">
                {title}
              </h2>
              <p className="mt-2 text-sm text-text-muted md:text-base">
                {body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
