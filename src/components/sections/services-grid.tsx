import Link from "next/link";
import {
  Bot,
  Clapperboard,
  Code2,
  LifeBuoy,
  Package,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { services, type ServiceIcon } from "@/content/services";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Content stores a key; the mapping to a component lives here. */
export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  identity: PenTool,
  video: Clapperboard,
  web: Code2,
  ai: Bot,
  software: Package,
  support: LifeBuoy,
};

export function ServicesGrid({
  locale,
  learnMoreLabel,
  className,
}: {
  locale: Locale;
  learnMoreLabel: string;
  className?: string;
}) {
  return (
    <RevealGroup
      className={
        className ??
        "grid gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3"
      }
    >
      {services[locale].map(({ slug, icon, title, summary, deliverables }) => {
        const Icon = serviceIcons[icon];
        return (
          <RevealItem key={slug} className="bg-surface-base">
            {/* The whole cell is the link, so the target is large and the
                hover state has one owner rather than competing children. */}
            <Link
              href={`/${locale}/services/${slug}`}
              className="group flex h-full flex-col p-7 transition-colors duration-(--duration-normal) ease-(--ease-out-expo) hover:bg-surface-raised md:p-9"
            >
              <Icon
                className="size-7 text-accent-premium transition-transform duration-(--duration-normal) ease-(--ease-out-expo) group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />

              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-base text-text-muted">{summary}</p>

              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {deliverables.map((item) => (
                  <li key={item} className="text-sm text-text-subtle">
                    {item}
                  </li>
                ))}
              </ul>

              <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent-premium">
                {learnMoreLabel}
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-accent-premium transition-[width] duration-(--duration-normal) ease-(--ease-out-expo) group-hover:w-9"
                />
              </span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
