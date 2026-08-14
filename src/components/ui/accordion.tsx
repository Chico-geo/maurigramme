"use client";

import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const AccordionRoot = A.Root;

export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof A.Item>) {
  return (
    <A.Item
      className={cn("border-b border-border-subtle", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof A.Trigger>) {
  return (
    <A.Header className="flex">
      <A.Trigger
        className={cn(
          "group flex flex-1 cursor-pointer items-center justify-between gap-4",
          "py-5 text-start text-lg font-medium text-text-primary",
          "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
          "hover:text-accent-premium",
          className,
        )}
        {...props}
      >
        {children}
        {/* Rotation reads the same in both directions, so no mirroring. */}
        <Plus
          className={cn(
            "size-5 shrink-0 text-text-subtle",
            "transition-transform duration-(--duration-normal) ease-(--ease-out-expo)",
            "group-data-[state=open]:rotate-45",
          )}
          aria-hidden="true"
        />
      </A.Trigger>
    </A.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof A.Content>) {
  return (
    <A.Content
      className={cn(
        "overflow-hidden",
        "data-[state=open]:animate-[mg-accordion-open_var(--duration-normal)_var(--ease-out-expo)]",
        "data-[state=closed]:animate-[mg-accordion-close_var(--duration-fast)_var(--ease-out-soft)]",
      )}
      {...props}
    >
      <div className={cn("pb-5 text-base text-text-muted", className)}>
        {children}
      </div>
    </A.Content>
  );
}
