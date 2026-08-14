"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { RenderTier } from "@/lib/use-render-tier";

/**
 * Suspended sand. Not "floating particles" for their own sake — the drift is
 * slow and mostly lateral, the way fine sand actually hangs in still air, and
 * the field is dense near the object and sparse at the edges so it reads as
 * atmosphere rather than confetti.
 */

const COUNT: Record<RenderTier, number> = {
  full: 900,
  reduced: 260,
  static: 0,
};

/**
 * Seeded PRNG. `Math.random()` is impure and the React Compiler rejects it
 * during render — correctly, since a re-render would reshuffle the whole
 * field. A fixed seed also means the composition is reproducible, so the
 * particle layout can be art-directed rather than re-rolled every reload.
 */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A soft round sprite. Square GL points look like dead pixels. */
function makeSprite() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function ParticleBackground({ tier }: { tier: RenderTier }) {
  const points = useRef<THREE.Points>(null);
  const count = COUNT[tier];

  const sprite = useMemo(() => makeSprite(), []);

  const { geometry, drift } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const random = mulberry32(0x4d41_5552);

    for (let i = 0; i < count; i++) {
      // Bias toward the centre so density falls off at the frame edges.
      const r = Math.pow(random(), 0.6) * 4.2;
      const theta = random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = (random() - 0.5) * 5;
      positions[i * 3 + 2] = Math.sin(theta) * r - 1.2;
      speeds[i] = 0.006 + random() * 0.02;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, drift: speeds };
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      sprite?.dispose();
    },
    [geometry, sprite],
  );

  useFrame((state, delta) => {
    if (!points.current) return;
    const attr = points.current.geometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const yi = i * 3 + 1;
      arr[yi] += drift[i] * delta * 12;
      // Lateral sway, phase-offset per particle so the field never pulses.
      arr[i * 3] += Math.sin(t * 0.3 + i) * delta * 0.012;
      if (arr[yi] > 2.6) arr[yi] = -2.6;
    }
    attr.needsUpdate = true;

    points.current.rotation.y = t * 0.012;
  });

  if (count === 0) return null;

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={tier === "full" ? 0.028 : 0.036}
        map={sprite ?? undefined}
        color="#C8A878"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
