"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useField } from "@/components/ui/field";

/** Shared control chrome, so Input / Textarea / Select cannot drift apart. */
export const controlClasses = [
  "w-full rounded-md bg-surface-inset",
  "border border-border-strong",
  "px-3.5 text-base text-text-primary",
  "placeholder:text-text-subtle",
  "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
  "hover:border-accent-premium-deep",
  "focus:border-accent-premium focus:outline-none",
  "aria-[invalid=true]:border-status-danger",
  "disabled:cursor-not-allowed disabled:opacity-45",
];

export function Input({ className, ...props }: ComponentProps<"input">) {
  const { controlId, describedBy, invalid } = useField();

  return (
    <input
      id={controlId}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className={cn(controlClasses, "h-11", className)}
      {...props}
    />
  );
}
