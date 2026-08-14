import type Lenis from "lenis";

/**
 * The live Lenis instance, published so scroll-driven code can subscribe to
 * it without importing Lenis itself.
 *
 * GSAP's ScrollTrigger reads scroll position on the native `scroll` event.
 * Lenis advances the page from its own rAF loop, so ScrollTrigger's read can
 * land a frame behind the transform Lenis just applied — visible as a scrubbed
 * animation that lags the page by one frame. The fix is to call
 * `ScrollTrigger.update` from Lenis's own scroll callback, which needs a
 * handle on the instance.
 *
 * A registry rather than a prop or context: `SmoothScroll` is mounted per
 * page at the top of the tree, the consumers are arbitrarily deep, and this
 * keeps GSAP out of `SmoothScroll`'s import graph — so pages that use smooth
 * scroll without any GSAP work do not pull ScrollTrigger into their bundle.
 */

let instance: Lenis | null = null;
const subscribers = new Set<(lenis: Lenis | null) => void>();

export function registerLenis(next: Lenis | null) {
  instance = next;
  for (const notify of subscribers) notify(next);
}

/** Calls back immediately with the current instance, then on every change. */
export function subscribeLenis(notify: (lenis: Lenis | null) => void) {
  subscribers.add(notify);
  notify(instance);
  return () => {
    subscribers.delete(notify);
  };
}
