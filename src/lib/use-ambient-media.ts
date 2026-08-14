"use client";

import { useSyncExternalStore } from "react";

type NetworkInformation = { saveData?: boolean };

/**
 * Whether this visitor should be served decorative background media.
 *
 * Three groups are excluded, for three different reasons:
 *
 *  - `prefers-reduced-motion` — a continuously looping video behind text is
 *    precisely what that setting is asking not to be given.
 *  - `save-data` — half a megabyte of decoration is not a reasonable thing to
 *    spend someone's metered connection on.
 *  - A coarse pointer on ≤4 cores — sustained video decode behind a composited,
 *    blurred panel is a battery and thermal cost, which is the same line
 *    `useRenderTier` already draws for WebGL.
 *
 * Deliberately *not* `useRenderTier`: that one also fails closed when WebGL is
 * unavailable, and WebGL support has nothing to do with whether a device can
 * play an H.264 file.
 *
 * Read through `useSyncExternalStore` rather than an effect writing to state —
 * device capability is external state, and the effect form causes a cascading
 * render that the React Compiler flags. Same reasoning, and same shape, as
 * `use-render-tier.ts`.
 */
function detect(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const nav = navigator as Navigator & {
    connection?: NetworkInformation;
    hardwareConcurrency?: number;
  };

  if (nav.connection?.saveData) return false;
  if (
    window.matchMedia("(pointer: coarse)").matches &&
    (nav.hardwareConcurrency ?? 8) <= 4
  ) {
    return false;
  }

  return true;
}

/** Resolved once. Re-deciding mid-session would tear a playing video down. */
let cached: boolean | null = null;

const subscribe = () => () => {};

function getSnapshot(): boolean {
  cached ??= detect();
  return cached;
}

/** The server cannot know any of this; guessing guarantees a mismatch. */
const getServerSnapshot = (): boolean => false;

export function useAmbientMedia(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
