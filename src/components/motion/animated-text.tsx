"use client";

import { motion } from "motion/react";
import { DiamondRule } from "@/components/brand/diamond-rule";
import { cn } from "@/lib/cn";

/**
 * Word-by-word text reveal.
 *
 * **Splits on words, never on characters.** Arabic is cursive: every glyph
 * joins its neighbours, and wrapping individual letters in their own elements
 * breaks those joins, turning connected script into disconnected shapes. A
 * per-character reveal is a bug in this codebase, not an effect.
 *
 * Each word keeps a normal space after it so line-breaking and text selection
 * behave exactly as they would in plain markup.
 */
export function AnimatedText({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  /** Render the hero heading immediately, including before hydration. */
  immediate = Tag === "h1",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  immediate?: boolean;
}) {
  const words = text.split(" ");

  if (immediate) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {/* The visible text is assembled from spans, so it is announced as one
          continuous string only if we keep the spaces inside the flow. */}
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="mg-word inline-block max-w-full overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block max-w-full"
            initial={{ y: "110%" }}
            {...(immediate
              ? { animate: { y: 0 } }
              : {
                  whileInView: { y: 0 },
                  viewport: { once: true, margin: "0px 0px -8% 0px" },
                })}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/**
 * A small uppercase label that precedes section headings.
 *
 * The rule terminates in the mark's own diamond rather than simply stopping.
 * A bare hairline before an eyebrow is the most generic device on the web;
 * the diamond is the one piece of geometry that belongs only to this brand,
 * so threading it through every section is what makes the page look like its
 * own logo instead of like a template. It is also the only structural role
 * emerald plays in the layout — the identity is half emerald, and without
 * this the colour appears almost nowhere outside the mark itself.
 */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-2xs font-medium uppercase tracking-[0.2em] text-text-subtle",
        className,
      )}
    >
      <DiamondRule />
      {children}
    </span>
  );
}
