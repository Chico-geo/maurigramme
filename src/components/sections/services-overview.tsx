import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Section, SectionHeader } from "@/components/sections/section";
import { ServicesGrid } from "@/components/sections/services-grid";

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
        title="ست خدمات تغطي مشروعك من الفكرة إلى الإطلاق"
        body="لا تحتاج إلى التعامل مع أكثر من جهة. كل ما يخص حضورك الرقمي تجده هنا، بمعايير واحدة وفريق واحد."
      />

      <div className="mt-14">
        <ServicesGrid locale={locale} learnMoreLabel={dict.cta.learnMore} />
      </div>
    </Section>
  );
}
