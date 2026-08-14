/**
 * The single definition of the MAURIGRAMME M.
 *
 * Both the flat SVG mark and the extruded 3D object are generated from these
 * contours, so they cannot drift apart. Coordinates are in a 100×100 box with
 * y pointing **down** (SVG convention); the 3D builder flips and centres.
 *
 * Every vertex is a straight-line join — there are no curves in the identity.
 *
 * **Three pieces, not one.** The supplied brand mark is two-tone: the M is cut
 * down its own centre line, the left stroke carrying emerald and the right
 * carrying gold, with a rotated square resting in the valley beneath them. A
 * single closed contour cannot express that, so the silhouette is split at the
 * valley apex `(50, 54)` and the inner valley `(50, 70)` — the one vertical
 * where the two halves already meet, so the seam falls on existing geometry
 * and the outline is unchanged from the one-colour version.
 */

/** Left stroke — emerald. Outer edge, chamfered top, down the centre seam. */
export const M_LEFT: ReadonlyArray<readonly [number, number]> = [
  [16, 88], // outer bottom-left
  [16, 30],
  [24, 22], // 45° chamfer — the architectural cut
  [29, 22],
  [50, 54], // valley apex, at the vertical midpoint
  [50, 70], // centre seam, down to the inner valley
  [45, 70],
  [28, 44], // inner left stem
  [28, 88],
];

/** Right stroke — gold. The mirror, traced back up the centre seam. */
export const M_RIGHT: ReadonlyArray<readonly [number, number]> = [
  [50, 54],
  [71, 22],
  [76, 22],
  [84, 30], // mirrored chamfer
  [84, 88],
  [72, 88],
  [72, 44], // inner right stem
  [55, 70],
  [50, 70],
];

/**
 * The diamond, resting in the notch below the valley.
 *
 * A rotated square, not a rhombus: equal half-diagonals, so it reads as a
 * square standing on its point. It clears the inner valley edge (y = 70) by a
 * single unit — tucked into the notch as the brand sheet has it, close enough
 * to read as set *into* the M rather than floating under it — and stays
 * inside the M's own baseline.
 */
/**
 * Exported because the 3D build needs it. The diamond is the one piece that
 * rotates, and a mesh rotates about its own local origin — so unlike the two
 * strokes it cannot be left sitting in the shared coordinate space with its
 * origin at the mark's centre. It is centred on itself and then moved here.
 */
export const DIAMOND_CENTRE = [50, 77.5] as const;
const DIAMOND_RADIUS = 6.5;

export const M_DIAMOND: ReadonlyArray<readonly [number, number]> = [
  [DIAMOND_CENTRE[0], DIAMOND_CENTRE[1] - DIAMOND_RADIUS],
  [DIAMOND_CENTRE[0] + DIAMOND_RADIUS, DIAMOND_CENTRE[1]],
  [DIAMOND_CENTRE[0], DIAMOND_CENTRE[1] + DIAMOND_RADIUS],
  [DIAMOND_CENTRE[0] - DIAMOND_RADIUS, DIAMOND_CENTRE[1]],
];

/** All three pieces, in paint order. */
export const M_PIECES = {
  left: M_LEFT,
  right: M_RIGHT,
  diamond: M_DIAMOND,
} as const;

export type MPiece = keyof typeof M_PIECES;

function toPath(points: ReadonlyArray<readonly [number, number]>) {
  return `${points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ")} Z`;
}

export const M_PATHS: Record<MPiece, string> = {
  left: toPath(M_LEFT),
  right: toPath(M_RIGHT),
  diamond: toPath(M_DIAMOND),
};

export const M_BOX = { width: 100, height: 100 } as const;
