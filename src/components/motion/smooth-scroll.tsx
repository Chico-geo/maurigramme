"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerLenis } from "@/lib/lenis-registry";

/**
 * Lenis smooth scroll.
 *
 * Deliberately *not* mounted when the visitor asks for reduced motion —
 * hijacking the scroll wheel is the single most disorienting thing on this
 * list, and "reduced" has to mean the native scroll comes back, not that it
 * merely gets shorter.
 *
 * Lenis adds a `lenis` class to <html>, which globals.css uses to drop the
 * CSS `scroll-behavior: smooth` that would otherwise fight it.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch devices already have momentum scrolling tuned by the OS.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      // Matches --ease-out-expo, so scroll shares the motion language.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Published so scroll-driven consumers can sync to Lenis's own tick
    // instead of trailing it by a frame — see `@/lib/lenis-registry`.
    registerLenis(lenis);

    return () => {
      cancelAnimationFrame(frame);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
