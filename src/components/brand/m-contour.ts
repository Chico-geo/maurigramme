/**
 * The single definition of the MAURIGRAMME M silhouette.
 *
 * Both the flat SVG mark and the extruded 3D object are generated from this
 * one contour, so they cannot drift apart. Coordinates are in a 100×100 box
 * with y pointing **down** (SVG convention); the 3D builder flips and centres.
 *
 * Every vertex is a straight-line join — there are no curves in the identity.
 */
export const M_CONTOUR: ReadonlyArray<readonly [number, number]> = [
  [16, 88], // outer bottom-left
  [16, 30],
  [24, 22], // 45° chamfer — the architectural cut
  [29, 22],
  [50, 54], // valley apex, at the vertical midpoint
  [71, 22],
  [76, 22],
  [84, 30], // mirrored chamfer
  [84, 88],
  [72, 88],
  [72, 44], // inner right stem
  [55, 70], // inner valley
  [45, 70],
  [28, 44], // inner left stem
  [28, 88],
];

/** SVG `d` attribute derived from the contour. */
export const M_PATH = `${M_CONTOUR.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`,
).join(" ")} Z`;

export const M_BOX = { width: 100, height: 100 } as const;
