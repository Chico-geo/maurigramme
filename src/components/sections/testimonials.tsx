import { testimonials, testimonialsEmptyState } from "@/content/showcase";
import { Section, SectionHeader } from "@/components/sections/section";
import { EmptyState } from "@/components/sections/empty-state";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/**
 * Testimonials.
 *
 * The carousel is intentionally unbuilt: with zero real quotes there is
 * nothing to rotate, and a carousel of invented praise is the single worst
 * thing that could go on this page. The empty state explains the absence,
 * which is more persuasive than fake enthusiasm anyway.
 */
export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader
        label="آراء العملاء"
        title="نفضّل الصمت على شهادة غير حقيقية"
        align="center"
      />

      <div className="mt-12">
        {testimonials.length === 0 ? (
          <EmptyState
            title={testimonialsEmptyState.title}
            body={testimonialsEmptyState.body}
            label="لم تُنشر بعد"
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
                    <span className="block text-sm text-text-subtle">{role}</span>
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
