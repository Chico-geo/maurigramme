import type { ReactNode } from "react";

/**
 * Route arrival animation.
 *
 * `template.tsx` rather than `layout.tsx` because a template remounts on every
 * navigation — which is exactly what makes the animation re-run per route.
 * A layout persists, so an entrance placed there would play once and never
 * again.
 *
 * The motion is a 10px settle and nothing else. React's `<ViewTransition>`
 * would be the richer tool here (shared-element morphs between a portfolio
 * card and its detail hero), but it is not exported by the React that Next
 * 16.3.0 ships — the framework's own guide is ahead of the released version —
 * and there is no portfolio work to morph yet regardless. Revisit when both
 * change.
 *
 * Opacity and nothing else — a translate here would break the three `fixed`
 * elements in this subtree, including the skip link. The full reasoning is on
 * `mg-page-in` in `globals.css`, because that is where someone would go
 * looking before "improving" it into a transform.
 *
 * `--duration-fast`, not `normal`: the fade is charged against LCP on a cold
 * load, so it buys its polish at 180ms rather than 380ms.
 *
 * Reduced motion is covered by the global 1ms animation clamp — the page
 * simply arrives, which is the correct static end state rather than a
 * cancelled one.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="[animation:mg-page-in_var(--duration-fast)_var(--ease-out-soft)_both]">
      {children}
    </div>
  );
}
