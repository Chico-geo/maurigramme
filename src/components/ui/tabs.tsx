"use client";

import * as T from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Arrow-key navigation follows the reading direction via DirectionProvider. */

export const TabsRoot = T.Root;

export function TabsList({
  className,
  ...props
}: ComponentProps<typeof T.List>) {
  return (
    <T.List
      className={cn(
        "inline-flex items-center gap-1 rounded-md bg-surface-raised p-1",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof T.Trigger>) {
  return (
    <T.Trigger
      className={cn(
        "cursor-pointer rounded-sm px-4 py-2 text-sm font-medium text-text-muted",
        "pointer-coarse:py-3",
        "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
        "hover:text-text-primary",
        "data-[state=active]:bg-surface-inset data-[state=active]:text-accent-premium",
        "disabled:pointer-events-none disabled:opacity-45",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof T.Content>) {
  return (
    <T.Content
      className={cn(
        "mt-5 outline-none",
        "data-[state=active]:animate-[mg-rise_var(--duration-normal)_var(--ease-out-expo)]",
        className,
      )}
      {...props}
    />
  );
}
