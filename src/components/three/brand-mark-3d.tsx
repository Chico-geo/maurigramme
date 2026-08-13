"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { M_CONTOUR } from "@/components/brand/m-contour";
import type { RenderTier } from "@/lib/use-render-tier";

/**
 * The M, extruded from the shared contour.
 *
 * Two materials, not one: a dark metal body and a thin glass slab sitting a
 * hair in front of it. The glass is what produces the champagne highlight
 * rolling across the chamfers as the object turns — a single metal material
 * reads flat at these angles because there is no environment map to catch.
 */

const SCALE = 1 / 46;

function buildGeometry(tier: RenderTier) {
  const shape = new THREE.Shape();

  M_CONTOUR.forEach(([x, y], i) => {
    // SVG y-down, centred, to three.js y-up.
    const px = (x - 50) * SCALE;
    const py = (50 - y) * SCALE;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();

  const detailed = tier === "full";

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    // The bevel is what catches the light. It is the last thing to cut.
    bevelSegments: detailed ? 4 : 2,
    curveSegments: detailed ? 8 : 4,
  }).center();
}

export function BrandMark3D({
  tier,
  pointer,
}: {
  tier: RenderTier;
  /** Smoothed −1…1 cursor position, or null when the pointer is idle/absent. */
  pointer: React.RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => buildGeometry(tier), [tier]);

  // ExtrudeGeometry allocates buffers; React will not free them for us.
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    if (!group.current) return;

    const { x, y } = pointer.current;
    // Target a shallow tilt. Large rotation makes the silhouette illegible,
    // which defeats the point of it being a logo.
    const targetY = x * 0.42;
    const targetX = y * 0.26;

    // Frame-rate independent damping, so a 120Hz display does not move faster.
    const k = 1 - Math.pow(0.0015, delta);
    group.current.rotation.y += (targetY - group.current.rotation.y) * k;
    group.current.rotation.x += (targetX - group.current.rotation.x) * k;

    // A slow idle drift so the object is never completely inert.
    group.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.045;
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow={tier === "full"}>
        <meshPhysicalMaterial
          color="#141414"
          metalness={0.92}
          roughness={0.28}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Glass shell, fractionally larger, carrying the warm specular. */}
      <mesh geometry={geometry} scale={1.012} renderOrder={1}>
        <meshPhysicalMaterial
          transparent
          transmission={tier === "full" ? 0.72 : 0}
          opacity={tier === "full" ? 1 : 0.18}
          thickness={0.5}
          roughness={0.08}
          ior={1.42}
          metalness={0}
          color="#E2C79A"
          attenuationColor="#C8A878"
          attenuationDistance={1.4}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
