import { Check, Cpu, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { Section } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ProductDetails({
  product,
  dict,
}: {
  product: SoftwareProduct;
  dict: Dictionary;
}) {
  return (
    <Section id="details">
      <RevealGroup className="grid gap-10 lg:grid-cols-3">
        <RevealItem>
          <h2 className="flex items-center gap-2.5 text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
            <Check
              aria-hidden="true"
              className="size-4 text-accent-technical"
            />
            {dict.software.featuresLabel}
          </h2>
          <ul className="mt-5 space-y-3">
            {product.features.map((item) => (
              <li key={item} className="text-base text-text-primary">
                {item}
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem>
          <h2 className="flex items-center gap-2.5 text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
            <Cpu aria-hidden="true" className="size-4 text-accent-technical" />
            {dict.software.requirementsLabel}
          </h2>
          <ul className="mt-5 space-y-3">
            {product.requirements.map((item) => (
              <li key={item} className="text-base text-text-primary">
                {item}
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem>
          <h2 className="flex items-center gap-2.5 text-2xs font-medium uppercase tracking-[0.18em] text-text-subtle">
            <ShieldCheck
              aria-hidden="true"
              className="size-4 text-accent-technical"
            />
            {dict.software.licenseInfoLabel}
          </h2>
          <dl className="mt-5 space-y-3 text-base">
            <div className="flex justify-between gap-4 text-text-primary">
              <dt className="text-text-muted">{dict.software.licenseLabel}</dt>
              <dd>{dict.software.licenseTypes[product.licenseType]}</dd>
            </div>
            <div className="flex justify-between gap-4 text-text-primary">
              <dt className="text-text-muted">{dict.software.durationLabel}</dt>
              <dd>{dict.software.durations[product.duration]}</dd>
            </div>
            <div className="flex justify-between gap-4 text-text-primary">
              <dt className="text-text-muted">{dict.software.version}</dt>
              <dd>{product.version}</dd>
            </div>
          </dl>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
