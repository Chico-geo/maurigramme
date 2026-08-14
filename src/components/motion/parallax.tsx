"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Vertical parallax tied to the element's own progress through the viewport.
 *
 * Y-axis only, on purpose: a horizontal parallax would need to be negated in
 * RTL, and the effect reads the same either way, so the direction-dependent
 * complexity buys nothing.
 */
export function Parallax({
  children,
  /** Pixels of travel across the full pass. Negative moves against the scroll. */
  distance = 60,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [distance, -distance],
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
