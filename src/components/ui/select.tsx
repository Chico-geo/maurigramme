"use client";

import * as S from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useField } from "@/components/ui/field";
import { controlClasses } from "@/components/ui/input";

/**
 * Radix supplies keyboard behaviour, typeahead and focus management. Position
 * flips automatically in RTL because `DirectionProvider` is mounted in the
 * root layout — without it the popover would open off the wrong edge.
 */

export const SelectRoot = S.Root;
export const SelectGroup = S.Group;
export const SelectLabel = S.Label;

export function SelectTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof S.Trigger>) {
  const { controlId, describedBy, invalid } = useField();

  return (
    <S.Trigger
      id={controlId}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className={cn(
        controlClasses,
        "flex h-11 items-center justify-between gap-2 text-start",
        "data-[placeholder]:text-text-subtle",
        className,
      )}
      {...props}
    >
      {children}
      <S.Icon asChild>
        <ChevronDown
          className="size-4 shrink-0 text-text-subtle transition-transform duration-(--duration-fast)"
          aria-hidden="true"
        />
      </S.Icon>
    </S.Trigger>
  );
}

export function SelectValue(props: ComponentProps<typeof S.Value>) {
  return <S.Value {...props} />;
}

export function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: ComponentProps<typeof S.Content>) {
  return (
    <S.Portal>
      <S.Content
        position={position}
        sideOffset={6}
        className={cn(
          "z-(--z-overlay) overflow-hidden rounded-md",
          "border border-border-subtle bg-surface-overlay shadow-overlay",
          "min-w-(--radix-select-trigger-width)",
          "data-[state=open]:animate-[mg-scale-in_var(--duration-fast)_var(--ease-out-expo)]",
          className,
        )}
        {...props}
      >
        <S.Viewport className="p-1">{children}</S.Viewport>
      </S.Content>
    </S.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof S.Item>) {
  return (
    <S.Item
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2",
        "rounded-sm px-2.5 py-2 text-sm text-text-muted outline-none",
        "data-[highlighted]:bg-surface-inset data-[highlighted]:text-text-primary",
        "data-[state=checked]:text-accent-premium",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        className,
      )}
      {...props}
    >
      <span className="flex size-4 shrink-0 items-center justify-center">
        <S.ItemIndicator>
          <Check className="size-4" aria-hidden="true" />
        </S.ItemIndicator>
      </span>
      <S.ItemText>{children}</S.ItemText>
    </S.Item>
  );
}
