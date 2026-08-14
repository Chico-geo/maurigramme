"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale } from "@/i18n/config";
import { errorMessages } from "@/content/error-messages";
import { StatusScreen } from "@/components/sections/status-screen";
import { Button } from "@/components/ui/button";

/**
 * Route-level error boundary for everything under `[lang]`.
 *
 * Client Component by framework contract, so the locale comes from
 * `useParams()` — `next/root-params` throws outside Server Components
 * (CLAUDE.md §3).
 *
 * `reset()` re-renders the segment rather than reloading the document, so a
 * transient failure recovers without losing the visitor's scroll position or
 * refetching the whole page.
 */
export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ lang?: string }>();
  const locale = isLocale(params?.lang) ? params.lang : defaultLocale;
  const copy = errorMessages[locale];

  return (
    <StatusScreen
      code={copy.code}
      title={copy.title}
      body={copy.body}
      // The digest is the only handle support has on a specific production
      // failure. The message itself is withheld in production by Next, and
      // surfacing raw internals to a visitor would leak implementation detail.
      footnote={
        error.digest ? (
          <span dir="ltr">
            {copy.digest}: {error.digest}
          </span>
        ) : undefined
      }
    >
      <Button size="lg" onClick={reset}>
        {copy.retry}
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href={`/${locale}`}>{copy.home}</Link>
      </Button>
    </StatusScreen>
  );
}
