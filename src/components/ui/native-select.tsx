"use client";

import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { useField } from "@/components/ui/field";
import { controlClasses } from "@/components/ui/input";

/**
 * A plain `<select>`, not the Radix primitive: this participates in
 * `FormData` for free (needed for the request form's Server Action /
 * `useActionState`) and works without JavaScript, at the cost of Radix's
 * richer popover styling — an acceptable trade for a form control.
 */
export function NativeSelect({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  const { controlId, describedBy, invalid } = useField();

  return (
    <div className="relative">
      <select
        id={controlId}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        className={cn(controlClasses, "h-11 appearance-none pe-10", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-3.5 my-auto size-4 text-text-subtle"
      />
    </div>
  );
}
