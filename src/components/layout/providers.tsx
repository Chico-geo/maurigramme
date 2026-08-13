"use client";

import { DirectionProvider } from "@radix-ui/react-direction";
import { Provider as TooltipProvider } from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/toast";

/**
 * Client-side context that every interactive primitive depends on.
 *
 * `DirectionProvider` is what makes Radix's own positioning logic RTL-aware —
 * without it, Select and Tooltip resolve `start`/`end` as if the document were
 * always LTR, and popovers open off the wrong edge in Arabic.
 */
export function Providers({
  dir,
  dismissLabel,
  children,
}: {
  dir: "rtl" | "ltr";
  /** Localised accessible name for the toast dismiss control. */
  dismissLabel: string;
  children: ReactNode;
}) {
  return (
    <DirectionProvider dir={dir}>
      <TooltipProvider delayDuration={200} skipDelayDuration={300}>
        <ToastProvider dismissLabel={dismissLabel}>{children}</ToastProvider>
      </TooltipProvider>
    </DirectionProvider>
  );
}
