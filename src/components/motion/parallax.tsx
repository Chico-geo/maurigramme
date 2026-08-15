"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Vertical parallax tied to the element's own progress through the viewport.
 *
 * Y-axis only, on purpose: a horizontal parallax would need to be negated in
 * RTL, and the effect reads the same either way, so the direction-dependent
 * complexity buys nothing.
 *
 * **Inert on coarse pointers.** A scroll-linked transform is recomputed on the
 * main thread for every scroll position, and touch scrolling is the one place
 * that goes badly: during momentum ("flick") scrolling the browser drives the
 * page off the main thread, so the transform arrives late and the element
 * visibly lags and snaps rather than gliding. The effect also depends on a
 * slow, deliberate scroll to read as depth at all — a flick past it shows
 * nothing but the jitter. Every other pointer-precision effect here already
 * stands down on touch (Lenis, `MagneticButton`, `useRenderTier`); this was
 * the one that did not, and it was the most visible of them.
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
  const coarse = useMediaQuery("(pointer: coarse)");

  // `useScroll` still runs — hooks cannot be called conditionally — but with a
  // flat output range the transform never changes, so Motion has nothing to
  // write and the element keeps its static position.
  const still = reduced || coarse;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    still ? [0, 0] : [distance, -distance],
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
