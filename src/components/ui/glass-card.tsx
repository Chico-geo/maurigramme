import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Deliberately restrained. The brief rejects "excessive glassmorphism", so
 * this exists for exactly one job: a panel that sits *over* moving content —
 * a 3D scene, a video, a parallax image — where the backdrop needs to read
 * through. Do not use it as a default card; use `Card` for that.
 *
 * `backdrop-blur` is expensive and forces a compositing layer, so it is
 * dropped entirely on small screens where the panel usually covers the
 * backdrop anyway.
 */
export function GlassCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative rounded-lg p-6",
        "border border-white/8 bg-white/4",
        "md:bg-white/3 md:backdrop-blur-xl",
        "shadow-raised",
        className,
      )}
      {...props}
    />
  );
}
