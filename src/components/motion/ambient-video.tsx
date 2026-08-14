"use client";

import { useEffect, useRef } from "react";
import { useAmbientMedia } from "@/lib/use-ambient-media";
import { cn } from "@/lib/cn";

/**
 * A decorative, looping background video that is allowed to not load.
 *
 * The poster is the real baseline, not a placeholder: it ships as a 46KB
 * still and is what a visitor sees if the video never arrives. `src` is
 * assigned from an effect rather than written in the markup, so for anyone who
 * should not get it, **the file is never requested at all** — `preload="none"`
 * would still fetch on play, and a `<source>` in the HTML is a request the
 * server-rendered document has already committed to.
 *
 * Who is excluded, and why, lives in `useAmbientMedia`.
 *
 * It also pauses off-screen. A loop that keeps decoding after the visitor has
 * scrolled past is spending power on something nobody is looking at.
 */
export function AmbientVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const enabled = useAmbientMedia();

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Autoplay can still be refused (iOS low-power mode, for one).
          // The poster stays underneath, so a rejection is not a broken state.
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <video
      ref={ref}
      // `poster` renders immediately and stays visible until the first frame
      // decodes, so there is no flash of empty black behind the copy.
      poster={poster}
      src={enabled ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
