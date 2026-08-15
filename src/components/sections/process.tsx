"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { useMediaQuery } from "@/lib/use-media-query";
import { processSteps, sections } from "@/content/homepage";
import { Section, SectionHeader } from "@/components/sections/section";
import { RevealItem, RevealGroup } from "@/components/motion/reveal";

/**
 * The five stages, connected by a line that draws itself as the section
 * scrolls past.
 *
 * The connector is a `scaleX` transform with a direction-aware origin — in
 * RTL it must grow from the right, so `transform-origin` follows the reading
 * direction rather than being pinned to `left`.
 */
export function Process({ label, locale }: { label: string; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // The rail itself is `hidden … lg:block` — below that the steps stack and a
  // horizontal connector would be meaningless. Without this the scrub still
  // ran on phones, recomputing a transform on every scroll frame for an
  // element `display: none` meant nobody could see.
  const railVisible = useMediaQuery("(min-width: 64rem)");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduced || !railVisible ? [1, 1] : [0, 1],
  );

  return (
    <Section id="process">
      <SectionHeader
        label={label}
        title={sections[locale].process.title}
        body={sections[locale].process.body}
      />

      <div ref={ref} className="relative mt-16">
        {/* Rail sits behind the numbers; hidden on small screens where the
            steps stack vertically and a horizontal line would be meaningless. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-6 hidden h-px bg-border-subtle lg:block"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scale }}
          className="absolute inset-x-0 top-6 hidden h-px origin-[left] bg-accent-premium lg:block rtl:origin-[right]"
        />

        <RevealGroup
          className="grid gap-10 lg:grid-cols-5 lg:gap-6"
          stagger={0.09}
        >
          {processSteps[locale].map(({ number, title, body }) => (
            <RevealItem key={number} className="relative">
              <span className="relative z-(--z-raised) inline-grid size-12 place-items-center rounded-pill border border-border-strong bg-surface-base font-mono text-sm text-accent-premium">
                {number}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2.5 text-base text-text-muted">{body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
