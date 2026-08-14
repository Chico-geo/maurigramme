import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Section, SectionHeader } from "@/components/sections/section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { sections } from "@/content/homepage";

export function ServicesOverview({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="services">
      <SectionHeader
        label={dict.nav.services}
        title={sections[locale].services.title}
        body={sections[locale].services.body}
      />

      <div className="mt-14">
        <ServicesGrid locale={locale} learnMoreLabel={dict.cta.learnMore} />
      </div>
    </Section>
  );
}
