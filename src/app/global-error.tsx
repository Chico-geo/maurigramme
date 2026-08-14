"use client";

import { defaultLocale, localeDirection, localeTag } from "@/i18n/config";
import { errorMessages } from "@/content/error-messages";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/**
 * Last-resort boundary: catches failures in the root layout itself.
 *
 * Because `[lang]/layout.tsx` *is* this app's root layout, a failure there
 * means no `<html>`/`<body>` was ever emitted â€” so this file has to supply
 * them, and import `globals.css` on its own.
 *
 * Kept deliberately dependency-light. `StatusScreen`, `Container` and
 * `Button` are not used here: at this point the layout that renders them has
 * already thrown, and every extra import is another thing that can fail on
 * the way to showing the visitor a readable message. This is the one place in
 * the codebase where inline structure beats composition.
 *
 * The locale segment is unavailable this far up, so it falls back to Arabic â€”
 * the default locale and the design baseline.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const copy = errorMessages[defaultLocale];

  return (
    <html
      lang={localeTag[defaultLocale]}
      dir={localeDirection[defaultLocale]}
      className={fontVariables}
    >
      <body>
        <main className="grid min-h-svh place-items-center px-6 py-24 text-center">
          <div>
            <p className="font-mono text-2xs uppercase tracking-[0.32em] text-accent-premium">
              {copy.code}
            </p>

            <h1 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-(--lh-tight) md:text-4xl">
              {copy.title}
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-text-muted">
              {copy.body}
            </p>

            <button
              type="button"
              onClick={reset}
              className="mt-10 inline-flex h-13 cursor-pointer items-center justify-center rounded-md bg-accent-premium px-7 text-lg font-medium text-text-on-accent transition-colors duration-(--duration-fast) ease-(--ease-out-soft) hover:bg-accent-premium-bright"
            >
              {copy.retry}
            </button>

            {error.digest && (
              <p dir="ltr" className="mt-10 font-mono text-xs text-text-subtle">
                {copy.digest}: {error.digest}
              </p>
            )}
          </div>
        </main>
      </body>
    </html>
  );
}
