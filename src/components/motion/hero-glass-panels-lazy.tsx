"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/i18n/config";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Loads the glass cascade — and GSAP with it — only on viewports that can
 * actually show it.
 *
 * The panels are `hidden xl:block`, but CSS visibility has nothing to do with
 * whether the code ships: a static `import gsap from "gsap"` puts it in the
 * bundle for everyone. Measured, that was a **114KB minified chunk (~45KB
 * gzipped), roughly 7% of the page's JavaScript**, downloaded and parsed by
 * every phone for a component `display: none` guarantees they will never see.
 *
 * `next/dynamic` with `ssr: false` moves it behind a real viewport check, so
 * the cost lands only where the feature does. This is also the second dynamic
 * boundary in the codebase, alongside `Hero3D` — both for the same reason:
 * heavy, decorative, and not needed by everyone.
 *
 * The query is `80rem`, matching the `xl` breakpoint the panels render at.
 * `useMediaQuery` subscribes rather than resolving once, so resizing a desktop
 * window across the boundary mounts or unmounts the cascade rather than
 * leaving a stale decision behind.
 */
const HeroGlassPanels = dynamic(
  () =>
    import("@/components/motion/hero-glass-panels").then(
      (m) => m.HeroGlassPanels,
    ),
  // No `loading` fallback: this is decoration behind the copy, and a
  // placeholder for it would be more visually disruptive than its absence.
  { ssr: false },
);

export function HeroGlassPanelsLazy({
  locale,
  dir,
}: {
  locale: Locale;
  dir: "rtl" | "ltr";
}) {
  const wideEnough = useMediaQuery("(min-width: 80rem)");
  if (!wideEnough) return null;

  return <HeroGlassPanels locale={locale} dir={dir} />;
}
