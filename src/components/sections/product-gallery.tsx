import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SoftwareProduct } from "@/content/software";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ProductGallery({
  product,
  dict,
}: {
  product: SoftwareProduct;
  dict: Dictionary;
}) {
  if (product.screenshots.length === 0) return null;

  return (
    <Section id="screenshots" className="bg-surface-raised">
      <SectionHeader
        label={dict.software.screenshotsLabel}
        title={product.name}
      />

      <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2">
        {product.screenshots.map((src) => (
          <RevealItem
            key={src}
            className="relative aspect-16/10 overflow-hidden rounded-lg bg-surface-inset"
          >
            <Image src={src} alt={product.name} fill className="object-cover" />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
