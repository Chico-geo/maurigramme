"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The sticky header shell.
 *
 * Client only to track whether the page has left the top. `children` is
 * server-rendered and passed through as a prop, so the nav itself never
 * enters the client bundle (CLAUDE.md §4).
 *
 * `overlay` pages open with a full-bleed hero. There the bar starts fully
 * transparent and borderless — a translucent strip with a hairline under it,
 * laid across the top of the hero from the first frame, crops the composition
 * before the visitor has seen it. Once scrolled, the surface and border come
 * back, because from then on there is content passing underneath that the
 * bar has to separate itself from.
 *
 * Pages without a full-bleed hero pass `overlay={false}` and stay solid
 * throughout — there is nothing to reveal, and a bar that fades in over a
 * normal page header just looks unstable.
 *
 * **Why a sentinel and not a scroll listener.** A `scroll` handler runs on
 * every event and has to read `window.scrollY`, which is a layout read on the
 * main thread during the one interaction that most needs to stay smooth —
 * and this page is scrolled by Lenis's rAF loop, so those events arrive at
 * animation frequency. An IntersectionObserver is delivered by the browser
 * only when the sentinel actually crosses the viewport edge: two callbacks
 * per page instead of hundreds, and no scroll-position reads at all.
 */
export function SiteHeader({
  children,
  overlay = false,
}: {
  children: ReactNode;
  overlay?: boolean;
}) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const node = sentinel.current;
    if (!overlay || !node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [overlay]);

  const solid = !overlay || scrolled;

  return (
    <>
      {/* Absolutely positioned against the initial containing block, so it
          sits at the document's top edge and takes no layout space. Its
          height is the distance the page must travel before the bar
          resolves. */}
      {overlay && (
        <div
          ref={sentinel}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24"
        />
      )}

      {/* Without JavaScript the observer never runs and the bar would stay
          transparent for the whole page, not just over the hero — legible at
          the top, unreadable once content scrolls under it. The transparent
          state is the enhancement, so it is the one that gets withdrawn. */}
      {overlay && (
        <noscript>
          <style>{`[data-site-header]{background-color:var(--color-surface-base);border-bottom-color:var(--color-border-subtle)}`}</style>
        </noscript>
      )}

      <header
        data-site-header=""
        className={cn(
          "sticky top-0 z-(--z-nav) border-b",
          "transition-[background-color,border-color,backdrop-filter]",
          "duration-(--duration-normal) ease-(--ease-out-expo)",
          solid
            ? "border-border-subtle bg-surface-base/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        {children}
      </header>
    </>
  );
}
