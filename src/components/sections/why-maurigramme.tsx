import type { Locale } from "@/i18n/config";
import { pillars, sections } from "@/content/homepage";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function WhyMaurigramme({ locale }: { locale: Locale }) {
  return (
    <Section id="why" className="bg-surface-raised">
      <SectionHeader
        label={sections[locale].why.label}
        title={sections[locale].why.title}
        align="center"
      />

      <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
        {pillars[locale].map(({ key, label, title, body }) => (
          <RevealItem key={key}>
            <article className="group relative h-full overflow-hidden rounded-lg border border-border-subtle bg-surface-base p-8 transition-colors duration-(--duration-normal) hover:border-border-accent md:p-10">
              {/* The Latin label is a typographic device, not a translation —
                  it stays LTR so it is not reordered inside Arabic text. */}
              <span
                dir="ltr"
                className="font-latin text-2xs font-semibold uppercase tracking-[0.28em] text-accent-premium-deep"
              >
                {label}
              </span>

              <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
              <p className="mt-4 text-base text-text-muted">{body}</p>

              <span
                aria-hidden="true"
                /* `start-0` not `inset-x-0`: the latter pins both edges and
                   would fight the width animation. */
                className="absolute bottom-0 start-0 h-px w-0 bg-linear-to-r from-accent-premium to-transparent transition-[width] duration-(--duration-slow) ease-(--ease-out-expo) group-hover:w-full rtl:bg-linear-to-l"
              />
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
