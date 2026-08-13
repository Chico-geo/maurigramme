"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";
import type { RenderTier } from "@/lib/use-render-tier";

/**
 * The lighting rig. Three sources, each with a job:
 *
 * - a warm champagne key that **follows the cursor**, so the highlight rolling
 *   across the chamfers is the thing that responds to the visitor;
 * - a cool emerald rim from below-right, fixed, so the silhouette separates
 *   from the near-black background at every rotation;
 * - a very low ambient, because on an obsidian canvas an ambient of any
 *   strength flattens the whole object into a grey cutout.
 */
export function InteractiveLight({
  tier,
  pointer,
}: {
  tier: RenderTier;
  pointer: React.RefObject<{ x: number; y: number }>;
}) {
  const key = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    if (!key.current) return;
    const { x, y } = pointer.current;
    const k = 1 - Math.pow(0.002, delta);
    key.current.position.x += (x * 3.2 - key.current.position.x) * k;
    key.current.position.y += (y * 2.2 + 1.6 - key.current.position.y) * k;
  });

  return (
    <>
      <ambientLight intensity={0.14} color="#8A8A8A" />

      <pointLight
        ref={key}
        position={[-1.6, 1.8, 3.2]}
        intensity={tier === "full" ? 34 : 26}
        distance={14}
        decay={2}
        color="#E2C79A"
        castShadow={tier === "full"}
        shadow-mapSize={[512, 512]}
      />

      <pointLight
        position={[2.6, -1.8, 1.4]}
        intensity={tier === "full" ? 16 : 12}
        distance={11}
        decay={2}
        color="#18A879"
      />

      {/* Cold top edge so the chamfers register as cut planes, not curves. */}
      <directionalLight position={[0, 4, 1]} intensity={0.5} color="#F5F5F5" />
    </>
  );
}
