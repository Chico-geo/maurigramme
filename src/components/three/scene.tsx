"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { BrandMark3D } from "@/components/three/brand-mark-3d";
import { InteractiveLight } from "@/components/three/interactive-light";
import { ParticleBackground } from "@/components/three/particle-background";
import type { RenderTier } from "@/lib/use-render-tier";

/**
 * The R3F canvas. Loaded only via `Hero3D`'s dynamic import, so three.js is
 * never in the initial bundle.
 *
 * Two things here matter more than anything visual:
 *
 * 1. The frameloop is **demand-driven off visibility**. A WebGL scene that
 *    keeps rendering while scrolled past, or while the tab is hidden, is a
 *    battery drain the visitor cannot see.
 * 2. The environment map is generated in-scene from `Lightformer`s rather
 *    than fetched. drei's `preset` environments pull an HDRI from a CDN —
 *    a third-party request on the critical path, which is not acceptable.
 */
export function Scene({ tier }: { tier: RenderTier }) {
  const host = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);

  // Pointer drives the light and the tilt. Tracked on the window rather than
  // the canvas so the object still responds while the cursor is over the
  // headline sitting on top of it.
  useEffect(() => {
    if (tier === "static") return;
    // A coarse pointer has no hover position to follow.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tier]);

  // Scroll nudges the object without a scroll library: the hero only needs
  // its own progress, and Lenis does not arrive until the homepage.
  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = THREE.MathUtils.clamp(
        -rect.top / Math.max(rect.height, 1),
        0,
        1,
      );
      pointer.current.y = -progress * 0.9;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pause when off-screen or backgrounded.
  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting && !document.hidden),
      { threshold: 0.01 },
    );
    io.observe(el);

    const onVisibility = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const detailed = tier === "full";

  return (
    <div ref={host} className="h-full w-full">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, detailed ? 2 : 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{
          antialias: detailed,
          powerPreference: "high-performance",
          alpha: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <InteractiveLight tier={tier} pointer={pointer} />
        <BrandMark3D tier={tier} pointer={pointer} />
        <ParticleBackground tier={tier} />

        {detailed && (
          // `frames={1}` bakes once — the rig is static, so re-rendering the
          // cube map every frame would cost a great deal for no change.
          <Environment resolution={128} frames={1}>
            {/* Keyed to the brand gold rather than the champagne UI accent —
                a polished gold surface mostly reflects its environment, so
                this light is what decides the metal's colour. */}
            <Lightformer
              intensity={2.2}
              position={[-3, 2, 2]}
              scale={[6, 6, 1]}
              color="#D4AF6A"
            />
            <Lightformer
              intensity={1.1}
              position={[3, -2, 1]}
              scale={[5, 5, 1]}
              color="#18A879"
            />
            <Lightformer
              intensity={0.6}
              position={[0, 4, -2]}
              scale={[8, 2, 1]}
              color="#F5F5F5"
            />
          </Environment>
        )}
      </Canvas>
    </div>
  );
}
