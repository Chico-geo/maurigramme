import { cn } from "@/lib/cn";

/**
 * The digital grid the identity sits on.
 *
 * Always masked to a soft ellipse: an unmasked grid reads as a visible texture
 * pinned to the viewport, which is exactly the "background pattern" look the
 * brief rejects. Masked, it reads as depth — the surface catching light near
 * the centre and falling away at the edges.
 *
 * Extracted because the hero fallback, the closing CTA and the status screens
 * all sit on the same field, and three hand-tuned copies of it would drift.
 */
export function GridField({
  /** Cell size in px. Larger cells read calmer and further away. */
  cell = 64,
  /** Where the mask's light pools, as a `background-position` value. */
  origin = "50% 50%",
  className,
}: {
  cell?: number;
  origin?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 opacity-[0.14]", className)}
      style={{
        backgroundImage:
          "linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)",
        backgroundSize: `${cell}px ${cell}px`,
        maskImage: `radial-gradient(ellipse 70% 60% at ${origin}, #000 20%, transparent 75%)`,
      }}
    />
  );
}
