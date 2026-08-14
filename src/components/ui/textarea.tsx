"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useField } from "@/components/ui/field";
import { controlClasses } from "@/components/ui/input";

export function Textarea({
  className,
  rows = 5,
  ...props
}: ComponentProps<"textarea">) {
  const { controlId, describedBy, invalid } = useField();

  return (
    <textarea
      id={controlId}
      rows={rows}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className={cn(
        controlClasses,
        "resize-y py-3 leading-(--lh-body)",
        className,
      )}
      {...props}
    />
  );
}
