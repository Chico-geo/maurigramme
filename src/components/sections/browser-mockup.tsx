"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { websiteExamples } from "@/content/web-development";
import { cn } from "@/lib/cn";
import { BrandMark } from "@/components/brand/brand-mark";

/**
 * Browser chrome is always LTR — a URL bar is software UI, and Arabic
 * browsers render it left-to-right too. Mirroring it would be wrong, which
 * is why this is one of the few places `dir="ltr"` is set explicitly.
 *
 * Client component because switching the active example is real interaction,
 * not page navigation — there is nothing here worth a URL.
 */
export function BrowserMockup({
  dict,
  locale,
  className,
}: {
  dict: Dictionary;
  locale: Locale;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const examples = websiteExamples[locale];
  const example = examples[active];

  return (
    <div
      className={cn(
        "rounded-lg border border-border-subtle bg-surface-raised shadow-overlay",
        className,
      )}
    >
      <div
        dir="ltr"
        className="flex items-center gap-2 border-b border-border-subtle px-4 py-3"
      >
        <span className="size-2.5 rounded-pill bg-status-danger/70" />
        <span className="size-2.5 rounded-pill bg-status-warning/70" />
        <span className="size-2.5 rounded-pill bg-status-success/70" />
        <span className="ms-3 flex-1 truncate rounded-sm bg-surface-inset px-3 py-1 text-xs text-text-subtle">
          {example.url}
        </span>
      </div>

      <div className="relative grid h-72 place-items-center overflow-hidden bg-surface-base sm:h-80">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative flex flex-col items-center gap-6 px-8 text-center">
          <BrandMark className="w-16 opacity-80" />
          <ul className="flex flex-wrap justify-center gap-2">
            {example.highlights.map((item) => (
              <li
                key={item}
                className="rounded-pill border border-border-subtle bg-surface-raised px-3 py-1 text-xs text-text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={dict.webDevelopment.examplesLabel}
        className="flex flex-wrap gap-2 border-t border-border-subtle p-4"
      >
        {examples.map((item, i) => (
          <button
            key={item.type}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-pill px-3 py-1.5 text-xs font-medium transition-colors duration-(--duration-fast) pointer-coarse:py-2.5",
              i === active
                ? "bg-accent-premium text-text-on-accent"
                : "bg-surface-inset text-text-muted hover:text-text-primary",
            )}
          >
            {dict.webDevelopment.types[item.type]}
          </button>
        ))}
      </div>
    </div>
  );
}
