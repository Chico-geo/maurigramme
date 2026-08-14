import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const iconButton = cva(
  [
    "inline-flex items-center justify-center shrink-0",
    "cursor-pointer rounded-md",
    "transition-[background-color,color,border-color,transform]",
    "duration-(--duration-fast) ease-(--ease-out-soft)",
    "active:scale-[0.94]",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:size-[1.25em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        solid: "bg-surface-overlay text-text-primary hover:bg-surface-inset",
        outline:
          "border border-border-strong text-text-muted hover:text-accent-premium hover:border-accent-premium",
        ghost:
          "text-text-muted hover:bg-surface-overlay hover:text-text-primary",
      },
      // Never smaller than 44px on touch — see CLAUDE.md §9.
      size: {
        sm: "size-9 text-sm pointer-coarse:size-11",
        md: "size-11 text-base",
        lg: "size-13 text-lg",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);

export type IconButtonProps = ComponentProps<"button"> &
  VariantProps<typeof iconButton> & {
    /** Required: an icon-only control is invisible to screen readers without it. */
    label: string;
    asChild?: boolean;
  };

export function IconButton({
  className,
  variant,
  size,
  label,
  asChild = false,
  type,
  ...props
}: IconButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      type={asChild ? undefined : (type ?? "button")}
      aria-label={label}
      className={cn(iconButton({ variant, size }), className)}
      {...props}
    />
  );
}
