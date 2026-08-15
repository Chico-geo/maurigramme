"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Live `matchMedia` result.
 *
 * Unlike `useRenderTier` and `useAmbientMedia`, this one genuinely
 * re-subscribes: those resolve device capability once because re-tiering
 * mid-session would tear down a GL context or a playing video, whereas a
 * viewport width really does change under a resize and the answer must follow.
 *
 * Read through `useSyncExternalStore` rather than an effect writing to state —
 * the effect form causes a cascading render that the React Compiler flags.
 *
 * Returns `false` on the server: there is no viewport to measure, and guessing
 * would guarantee a hydration mismatch.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
