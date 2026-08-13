import { BrandMark } from "@/components/brand/brand-mark";
import { cn } from "@/lib/cn";

/**
 * The zero-WebGL visual — and the initial paint for every visitor, including
 * those who will get the full scene a moment later.
 *
 * It is designed to stand on its own rather than look like something failed:
 * the same mark, the same light direction, the same grid, rendered in CSS.
 * A visitor on `prefers-reduced-motion` should not be able to tell they are
 * looking at a substitute.
 */
export function SceneFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative isolate grid h-full w-full place-items-center", className)}
      aria-hidden="true"
    >
      {/* The digital grid the identity sits on. Masked to a soft vignette so
          it reads as depth rather than as a visible texture. */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 78%)",
        }}
      />

      {/* Warm key light from upper-left, matching the mark's own gradient. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 38% 30%, rgb(226 199 154 / 0.13), transparent 70%)",
        }}
      />
      {/* Cool emerald rim from lower-right — the technical accent as light. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 40% at 68% 74%, rgb(24 168 121 / 0.10), transparent 72%)",
        }}
      />

      <BrandMark
        showHorizon={false}
        className="relative w-[min(46%,22rem)] drop-shadow-[0_24px_60px_rgb(0_0_0/0.65)]"
      />
    </div>
  );
}
