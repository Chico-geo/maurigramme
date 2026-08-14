import { M_PATHS } from "@/components/brand/m-contour";
import { cn } from "@/lib/cn";

/**
 * The MAURIGRAMME M.
 *
 * Construction: straight-line joins only, no curves anywhere. The outer top
 * corners are chamfered at 45°, which is where the architectural read comes
 * from — the silhouette suggests a cut stone block rather than a typeface M.
 * The central V descends to the vertical midpoint, so the negative space
 * between the strokes reads as a dune valley rather than a letter counter.
 *
 * Two-tone, per the supplied brand sheet: the M is cut down its own centre
 * line, emerald on the left stroke and gold on the right, with a rotated
 * square resting in the valley beneath. The diamond is the identity's accent
 * — it replaced an earlier emerald rule under the mark, which was doing the
 * same job less precisely and is gone rather than left as a dead option.
 *
 * Fills are flat, not gradients. The brand sheet's mark is flat, and flat
 * fills need no `<defs>`, so several marks can share a page without colliding
 * on gradient ids. The dimensional treatment lives in the 3D object instead
 * (see `docs/3d.md`).
 *
 * The contours live in `m-contour.ts` and are shared with the 3D extrusion,
 * so the flat and dimensional marks cannot drift apart.
 */

export function BrandMark({
  className,
  title,
  /** Renders the mark in one colour — for embossing, watermarks, single-ink. */
  monochrome = false,
}: {
  className?: string;
  /** Provide when the mark stands alone; omit when adjacent text names it. */
  title?: string;
  monochrome?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("block", className)}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        d={M_PATHS.left}
        fill={
          monochrome ? "currentColor" : "var(--color-emerald-deep, #0F6B4F)"
        }
      />
      <path
        d={M_PATHS.right}
        fill={monochrome ? "currentColor" : "var(--color-gold, #D4AF6A)"}
      />
      <path
        d={M_PATHS.diamond}
        fill={
          monochrome ? "currentColor" : "var(--color-emerald-soft, #18A879)"
        }
        // In one ink the diamond would disappear into the strokes above it;
        // dropping it back separates the three shapes without a second colour.
        opacity={monochrome ? 0.55 : 1}
      />
    </svg>
  );
}
