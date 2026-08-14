import { testimonials, testimonialsEmptyState } from "@/content/showcase";
import { Section, SectionHeader } from "@/components/sections/section";
import { EmptyState } from "@/components/sections/empty-state";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/config";
import { sections } from "@/content/homepage";

/**
 * Testimonials.
 *
 * The carousel is intentionally unbuilt: with zero real quotes there is
 * nothing to rotate, and a carousel of invented praise is the single worst
 * thing that could go on this page. The empty state explains the absence,
 * which is more persuasive than fake enthusiasm anyway.
 */
export function Testimonials({ locale }: { locale: Locale }) {
  const copy = sections[locale].testimonials;
  return (
    <Section id="testimonials">
      <SectionHeader label={copy.label} title={copy.title} align="center" />

      <div className="mt-12">
        {testimonials.length === 0 ? (
          <EmptyState
            variant="statement"
            title={testimonialsEmptyState[locale].title}
            body={testimonialsEmptyState[locale].body}
            label={copy.badge}
          />
        ) : (
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(({ quote, author, role }) => (
              <RevealItem key={author}>
                <figure className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface-raised p-8">
                  <blockquote className="flex-1 text-lg text-text-primary">
                    {quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border-subtle pt-5">
                    <span className="block font-medium">{author}</span>
                    <span className="block text-sm text-text-subtle">
                      {role}
                    </span>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </Section>
  );
}
