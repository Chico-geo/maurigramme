import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const badge = cva(
  [
    "inline-flex items-center gap-1.5 rounded-pill",
    "px-2.5 py-1 text-xs font-medium",
    "whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        neutral: "bg-surface-inset text-text-muted",
        premium: "bg-accent-premium/12 text-accent-premium-bright",
        technical: "bg-accent-technical/12 text-accent-technical",
        success: "bg-status-success/12 text-status-success",
        warning: "bg-status-warning/12 text-status-warning",
        danger: "bg-status-danger/12 text-status-danger",
        /* Marks placeholder content. See ADR-009 — never dress fake data as real. */
        placeholder:
          "border border-dashed border-border-strong text-text-subtle uppercase tracking-wider",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badge>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badge({ variant }), className)} {...props} />;
}
