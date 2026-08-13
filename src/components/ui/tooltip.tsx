"use client";

import * as T from "@radix-ui/react-tooltip";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Tooltips are supplementary only. A tooltip is unreachable by touch and by
 * many assistive technologies, so it must never be the sole carrier of
 * essential information — see CLAUDE.md §9 on hover-only affordances.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  ...props
}: Omit<ComponentProps<typeof T.Content>, "content"> & {
  content: ReactNode;
  children: ReactNode;
}) {
  return (
    <T.Root>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content
          side={side}
          sideOffset={6}
          className={cn(
            "z-(--z-overlay) rounded-sm px-2.5 py-1.5",
            "bg-surface-inset text-xs text-text-primary shadow-overlay",
            "border border-border-subtle",
            "data-[state=delayed-open]:animate-[mg-fade-in_var(--duration-fast)_var(--ease-out-soft)]",
          )}
          {...props}
        >
          {content}
          <T.Arrow className="fill-surface-inset" />
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}
