"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  DIAMOND_CENTRE,
  M_DIAMOND,
  M_LEFT,
  M_RIGHT,
} from "@/components/brand/m-contour";
import type { RenderTier } from "@/lib/use-render-tier";

/**
 * The M, extruded from the shared contours as three separate solids.
 *
 * **Why three meshes and not one.** The identity is two-tone with a diamond in
 * the valley, and those three shapes are different *materials*, not one shape
 * in three colours: deep lacquered emerald, polished gold, and a lit gem. One
 * merged geometry could only ever carry one material.
 *
 * **Why that also makes it feel better.** Because the pieces are separate they
 * can respond to the pointer at different rates — the gold blade leads, the
 * emerald stroke follows a beat behind, and the diamond floats proud of both.
 * The mark reads as assembled out of depth rather than as a single plate being
 * tipped, and the depth is strongest exactly where the cursor is moving.
 */

const SCALE = 1 / 46;

/** Extrudes one contour in the mark's shared coordinate space. */
function buildPiece(
  points: ReadonlyArray<readonly [number, number]>,
  tier: RenderTier,
  depth: number,
) {
  const shape = new THREE.Shape();

  points.forEach(([x, y], i) => {
    // SVG y-down, centred on the 100×100 box, to three.js y-up.
    const px = (x - 50) * SCALE;
    const py = (50 - y) * SCALE;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();

  const detailed = tier === "full";

  // No `.center()`. Each piece has to stay where it sits relative to the
  // others — centring them individually would stack all three on the origin.
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    // The bevel is what catches the light. It is the last thing to cut.
    bevelSegments: detailed ? 4 : 2,
    curveSegments: detailed ? 8 : 4,
  });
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
  const goldRef = useRef<THREE.Group>(null);
  const emeraldRef = useRef<THREE.Group>(null);
  const diamondRef = useRef<THREE.Mesh>(null);
  const gem = useRef<THREE.MeshStandardMaterial>(null);

  const geometry = useMemo(
    () => ({
      // The strokes stay in shared space: they never rotate on their own, so
      // an origin at the mark's centre costs them nothing.
      left: buildPiece(M_LEFT, tier, 0.34),
      right: buildPiece(M_RIGHT, tier, 0.34),
      // Shallower and rounder — a gem set into the notch, not a third slab.
      // `.center()` is load-bearing: a mesh rotates about its own origin, and
      // in shared space the diamond's origin is the middle of the M, so
      // spinning it swung the gem around the whole letter in a wide orbit
      // instead of turning it on the spot. Centred here, placed by `position`.
      diamond: buildPiece(M_DIAMOND, tier, 0.2).center(),
    }),
    [tier],
  );

  // ExtrudeGeometry allocates buffers; React will not free them for us.
  useEffect(
    () => () => {
      geometry.left.dispose();
      geometry.right.dispose();
      geometry.diamond.dispose();
    },
    [geometry],
  );

  // The contours span y 22…88 in SVG space, so their midpoint is 55, not 50.
  // Lifting the whole group by that difference centres the mark on the origin
  // without centring the pieces against each other.
  const yOffset = (55 - 50) * SCALE;

  // Where the centred diamond has to be put back. Same mapping the contours
  // use, so it lands in exactly the notch the flat mark draws.
  const diamondBase = useMemo(
    () => ({
      x: (DIAMOND_CENTRE[0] - 50) * SCALE,
      y: (50 - DIAMOND_CENTRE[1]) * SCALE,
      // Clear of the strokes, which extrude 0 → 0.34. The centred gem spans
      // ±0.1 about its origin, so anything under ~0.44 leaves it embedded in
      // their depth — and the moment the pointer nudges it up toward the
      // valley the two solids intersect and z-fight.
      z: 0.46,
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;

    const { x, y } = pointer.current;
    // Target a shallow tilt. Large rotation makes the silhouette illegible,
    // which defeats the point of it being a logo.
    const targetY = x * 0.42;
    const targetX = y * 0.26;

    // Frame-rate independent damping, so a 120Hz display does not move faster.
    const damp = (base: number) => 1 - Math.pow(base, delta);

    const k = damp(0.0015);
    group.current.rotation.y += (targetY - group.current.rotation.y) * k;
    group.current.rotation.x += (targetX - group.current.rotation.x) * k;

    // A slow idle drift so the object is never completely inert.
    group.current.position.y =
      yOffset + Math.sin(state.clock.elapsedTime * 0.5) * 0.045;

    // Internal parallax. Same target, three different rates: the gold arrives
    // first, the emerald trails, and the gap between them is what reads as
    // depth. Static tier holds them together — no pointer, nothing to lead.
    if (tier === "static") return;

    if (goldRef.current) {
      const kg = damp(0.0006); // quickest
      goldRef.current.position.x +=
        (x * 0.055 - goldRef.current.position.x) * kg;
      goldRef.current.position.z +=
        (0.02 + Math.abs(x) * 0.03 - goldRef.current.position.z) * kg;
    }

    if (emeraldRef.current) {
      const ke = damp(0.006); // slowest — a beat behind the gold
      emeraldRef.current.position.x +=
        (x * -0.035 - emeraldRef.current.position.x) * ke;
    }

    if (diamondRef.current) {
      const kd = damp(0.0004);
      // Floats furthest forward and moves most, so it separates from the
      // strokes as the cursor travels. Offsets from the notch, never absolute
      // — treating these as absolute positions is what would drag the gem out
      // of the mark entirely.
      diamondRef.current.position.x +=
        (diamondBase.x + x * 0.085 - diamondRef.current.position.x) * kd;
      // Vertical travel is capped tighter than horizontal: the gem sits one
      // unit under the valley, so it has far less room upward than sideways,
      // where the stems are wide apart at this height.
      diamondRef.current.position.y +=
        (diamondBase.y + y * 0.03 - diamondRef.current.position.y) * kd;

      // Turning on its own axis: the one moving part, and the only place the
      // mark shows a facet rather than a face. Slow — a square has four-fold
      // symmetry, so anything quicker reads as a ticking pinwheel rather than
      // a gem catching the light.
      diamondRef.current.rotation.z += delta * 0.22;
    }

    // The gem breathes. Tied to the same clock as the drift so the two never
    // beat against each other.
    if (gem.current) {
      gem.current.emissiveIntensity =
        1.5 + Math.sin(state.clock.elapsedTime * 1.6) * 0.55;
    }
  });

  const detailed = tier === "full";

  return (
    <group ref={group} position-y={yOffset}>
      {/* Left stroke — deep lacquered emerald. Low metalness on purpose: a
          mirror finish here would lose the colour to the environment, and the
          emerald is half the identity. */}
      <group ref={emeraldRef}>
        <mesh geometry={geometry.left} castShadow={detailed}>
          <meshPhysicalMaterial
            color="#0F6B4F"
            metalness={0.45}
            roughness={0.34}
            clearcoat={detailed ? 0.8 : 0}
            clearcoatRoughness={0.18}
            envMapIntensity={1.05}
          />
        </mesh>
      </group>

      {/* Right stroke — polished gold, sitting a hair proud of the emerald so
          the centre seam catches a highlight instead of reading as a join. */}
      <group ref={goldRef} position-z={0.02}>
        <mesh geometry={geometry.right} castShadow={detailed}>
          <meshPhysicalMaterial
            color="#D4AF6A"
            metalness={0.96}
            roughness={0.17}
            envMapIntensity={1.3}
          />
        </mesh>
      </group>

      {/* The diamond. Emissive rather than lit, so it holds its colour even
          when the environment does not reach it — it is the accent, and an
          accent that disappears at some angles is not one. */}
      <mesh
        ref={diamondRef}
        geometry={geometry.diamond}
        position={[diamondBase.x, diamondBase.y, diamondBase.z]}
      >
        <meshStandardMaterial
          ref={gem}
          color="#18AB79"
          emissive="#18AB79"
          emissiveIntensity={1.5}
          metalness={0.3}
          roughness={0.12}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
