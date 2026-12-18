"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SceneFallback } from "@/components/three/scene-fallback";
import { useRenderTier } from "@/lib/use-render-tier";
import { cn } from "@/lib/cn";

/**
 * The only entry point to the 3D layer. Nothing else imports `Scene`.
 *
 * Load order, deliberately:
 *   1. Server renders `SceneFallback` — a complete, designed visual.
 *   2. Client resolves the render tier.
 *   3. If the device earns it, three.js is fetched and the canvas fades in
 *      *over* the fallback, which stays mounted underneath.
 *
 * The fallback is never a spinner and never a blank box, so a visitor who
 * never reaches step 3 is not looking at a failure.
 */
const Scene = dynamic(
  () => import("@/components/three/scene").then((m) => m.Scene),
  { ssr: false },
);

export function Hero3D({ className }: { className?: string }) {
  const tier = useRenderTier();
  const [canvasReady, setCanvasReady] = useState(false);

  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIdle(true), 1500);
    return () => window.clearTimeout(id);
  }, []);
  const wants3D = idle && (tier === "full" || tier === "reduced");

  // A frame's grace after mount before fading, so the first rendered frame is
  // a lit object rather than an empty canvas flashing over the fallback.
  useEffect(() => {
    if (!wants3D) return;
    const id = window.setTimeout(() => setCanvasReady(true), 120);
    return () => window.clearTimeout(id);
  }, [wants3D]);

  return (
    <div className={cn("relative isolate h-full w-full", className)}>
      <SceneFallback
        className={cn(
          "absolute inset-0 transition-opacity duration-(--duration-slow) ease-(--ease-out-expo)",
          canvasReady ? "opacity-0" : "opacity-100",
        )}
      />

      {wants3D && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-(--duration-slow) ease-(--ease-out-expo)",
            canvasReady ? "opacity-100" : "opacity-0",
          )}
        >
          <Scene tier={tier} />
        </div>
      )}
    </div>
  );
}
