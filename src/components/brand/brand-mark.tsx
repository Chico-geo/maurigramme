import { M_PATH } from "@/components/brand/m-contour";
import { cn } from "@/lib/cn";

/**
 * The MAURIGRAMME M.
 *
 * Construction: a single closed contour, no curves anywhere. The outer top
 * corners are chamfered at 45°, which is where the architectural read comes
 * from — the silhouette suggests a cut stone block rather than a typeface M.
 * The central V descends to the vertical midpoint, so the negative space
 * between the strokes reads as a dune valley rather than a letter counter.
 *
 * The contour lives in `m-contour.ts` and is shared with the 3D extrusion
 * (see `docs/3d.md`), so the flat and dimensional marks cannot drift apart.
 */

export function BrandMark({
  className,
  title,
  showHorizon = true,
}: {
  className?: string;
  /** Provide when the mark stands alone; omit when adjacent text names it. */
  title?: string;
  showHorizon?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("block", className)}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        {/* Light falls from above, as it would on a dune ridge at low sun. */}
        <linearGradient id="mg-mark-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-champagne, #E2C79A)" />
          <stop offset="100%" stopColor="var(--color-sand-deep, #A98B5C)" />
        </linearGradient>
      </defs>

      <path d={M_PATH} fill="url(#mg-mark-face)" />

      {/* A single emerald rule under the mark: the horizon the dune sits on,
          and the one place the technical accent appears in the identity. */}
      {showHorizon && (
        <rect
          x="16"
          y="93"
          width="68"
          height="2.5"
          fill="var(--color-emerald-soft, #18A879)"
        />
      )}
    </svg>
  );
}
