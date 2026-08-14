import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Depth on a near-black canvas comes from surface value and a hairline top
 * edge, not from drop shadows — a shadow against #080808 renders as nothing.
 */
const card = cva(
  [
    "relative rounded-lg",
    "transition-colors duration-(--duration-normal) ease-(--ease-out-expo)",
  ],
  {
    variants: {
      variant: {
        raised: "bg-surface-raised shadow-raised",
        outlined: "border border-border-subtle bg-surface-base",
        inset: "bg-surface-inset",
      },
      interactive: {
        true: "cursor-pointer hover:border-border-accent hover:bg-surface-overlay",
        false: "",
      },
      padding: { none: "", sm: "p-4", md: "p-6", lg: "p-8" },
    },
    defaultVariants: { variant: "raised", interactive: false, padding: "md" },
  },
);

export type CardProps = ComponentProps<"div"> & VariantProps<typeof card>;

export function Card({
  className,
  variant,
  interactive,
  padding,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(card({ variant, interactive, padding }), className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("text-xl font-semibold text-text-primary", className)}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: ComponentProps<"p">) {
  return (
    <p className={cn("text-base text-text-muted", className)} {...props} />
  );
}
