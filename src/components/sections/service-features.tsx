import { Check } from "lucide-react";
import type { Service } from "@/content/services";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ServiceFeatures({
  service,
  label,
}: {
  service: Service;
  label: string;
}) {
  return (
    <Section id="features">
      <SectionHeader label={label} title={service.title} />

      <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2">
        {service.deliverables.map((item) => (
          <RevealItem key={item}>
            <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-raised p-5">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-accent-technical"
              />
              <span className="text-base text-text-primary">{item}</span>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
