import { lang } from "next/root-params";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { GridField } from "@/components/brand/grid-field";
import { BrandMark } from "@/components/brand/brand-mark";

/**
 * Route-transition fallback.
 *
 * Not a spinner. A spinner says "wait" and nothing else; this says the site is
 * still here — the same mark, the same grid, and a sweep that follows the
 * reading direction. Most public routes are static and will never show it, so
 * it exists for the dynamic ones (portfolio and product detail, admin).
 *
 * `async` is safe here: the only awaits are the root param and a JSON import
 * that the locale's dictionary already has in module cache. No I/O, so the
 * fallback still paints immediately.
 */
export default async function Loading() {
  const resolved = await lang();
  const locale = isLocale(resolved) ? resolved : defaultLocale;
  const dict = await getDictionaryFor(locale);

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative isolate grid min-h-[70svh] place-items-center overflow-hidden"
    >
      <GridField cell={56} origin="50% 45%" />

      <div className="relative flex flex-col items-center">
        <BrandMark className="w-14 opacity-45" />

        {/* The track is clipped; the bar inside it is what moves. Animating a
            transform inside `overflow-hidden` costs no layout (CLAUDE.md §9). */}
        <div
          aria-hidden="true"
          className="mt-9 h-px w-40 overflow-hidden bg-border-subtle"
        >
          <div className="h-full w-full bg-accent-premium [animation:mg-sweep_1.5s_var(--ease-in-out-cine)_infinite] motion-reduce:hidden" />
          {/* Reduced motion gets a static, dimmed rail rather than a bar frozen
              mid-sweep by the global 1ms animation clamp. */}
          <div className="hidden h-full w-full bg-accent-premium-deep motion-reduce:block" />
        </div>

        <p className="mt-5 text-2xs uppercase tracking-[0.24em] text-text-subtle">
          {dict.states.loadingLabel}
        </p>
      </div>
    </div>
  );
}
