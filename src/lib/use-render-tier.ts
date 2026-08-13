"use client";

import { useSyncExternalStore } from "react";

/**
 * How much 3D this device should be asked to do.
 *
 * - `static`  — no WebGL at all. A designed still image, not a degraded scene.
 * - `reduced` — real WebGL, fewer particles, no post-processing, capped DPR.
 * - `full`    — the whole thing.
 *
 * Resolved **once** on mount and never revisited: re-tiering mid-session would
 * tear down and rebuild the GL context on a resize, which is far worse than
 * being slightly wrong about the device.
 */
export type RenderTier = "static" | "reduced" | "full";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    // A software rasteriser reports a context but cannot sustain a scene.
    const debug = (gl as WebGLRenderingContext).getExtension(
      "WEBGL_debug_renderer_info",
    );
    if (debug) {
      const renderer = String(
        (gl as WebGLRenderingContext).getParameter(debug.UNMASKED_RENDERER_WEBGL),
      ).toLowerCase();
      if (renderer.includes("swiftshader") || renderer.includes("llvmpipe")) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

type NetworkInformation = { saveData?: boolean };

function detect(): RenderTier {
  // Reduced motion is a stated preference, not a guess. It outranks capability.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "static";
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: NetworkInformation;
  };

  if (nav.connection?.saveData) return "static";
  if (!detectWebGL()) return "static";

  const memory = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;
  if (memory <= 2 || cores <= 2) return "static";
  if (memory <= 4 || cores <= 4) return "reduced";

  // Touch-first devices get the reduced scene regardless of reported specs:
  // sustained GPU load is a battery and thermal cost, not just a frame cost.
  if (window.matchMedia("(pointer: coarse)").matches) return "reduced";

  return "full";
}

/**
 * Device capability is external state, so it is read through
 * `useSyncExternalStore` rather than an effect writing to `useState` — the
 * latter causes a cascading render, which the React Compiler flags.
 *
 * The subscription is a no-op by design: the tier is resolved once and never
 * revisited (see above).
 */
let cached: RenderTier | null = null;

const subscribe = () => () => {};

function getSnapshot(): RenderTier {
  // Cached so the snapshot is referentially stable across renders.
  cached ??= detect();
  return cached;
}

/** The server cannot know any of this; guessing guarantees a mismatch. */
const getServerSnapshot = (): null => null;

export function useRenderTier(): RenderTier | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
