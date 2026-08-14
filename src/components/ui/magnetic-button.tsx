"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";

/**
 * A button that leans slightly toward the cursor.
 *
 * The transform lives on a wrapper rather than on the button itself. Wrapping
 * `Button` with `motion.create` would merge Motion's gesture props with the
 * native button handlers, and the two disagree on `onDrag` — the wrapper keeps
 * `Button` a plain button and sidesteps the conflict entirely.
 *
 * Constrained on purpose: max 6px of travel. A large magnetic pull makes a
 * control feel evasive, because the pointer arrives where the button *was*.
 *
 * Inert on coarse pointers, where there is no hover position to react to,
 * and under reduced motion.
 */
export function MagneticButton({
  children,
  strength = 0.28,
  className,
  ...props
}: ButtonProps & { strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, dx * strength)));
    rawY.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      className="inline-flex"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      <Button className={className} {...props}>
        {children}
      </Button>
    </motion.span>
  );
}
