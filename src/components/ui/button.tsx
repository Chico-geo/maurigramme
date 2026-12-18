import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Fills use obsidian text on a light accent (8.9:1 on sand, 6.6:1 on
 * emerald-soft). `accent-technical-deep` is never a fill behind text — it
 * sits at 2.5:1 and is structural only.
 */
const button = cva(
  [
    "inline-flex items-center justify-center gap-2 max-w-full whitespace-normal text-center [overflow-wrap:anywhere]",
    "font-medium cursor-pointer select-none",
    "transition-[background-color,color,border-color,transform,box-shadow]",
    "duration-(--duration-fast) ease-(--ease-out-soft)",
    // Press feedback, not a bounce.
    "active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-45",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-accent-premium text-text-on-accent rounded-md",
          "hover:bg-accent-premium-bright",
        ],
        technical: [
          "bg-accent-technical text-text-on-accent rounded-md",
          "hover:brightness-110",
        ],
        outline: [
          "border border-border-strong text-text-primary rounded-md",
          "hover:border-accent-premium hover:text-accent-premium",
        ],
        ghost: [
          "text-text-muted rounded-md",
          "hover:bg-surface-overlay hover:text-text-primary",
        ],
        link: [
          "text-accent-premium underline-offset-4 hover:underline",
          "h-auto p-0",
        ],
      },
      size: {
        // `sm` is a dense *desktop* size. On a coarse pointer it grows to the
        // 44px touch minimum rather than staying a 36px target.
        sm: "min-h-9 py-2 px-3 text-sm pointer-coarse:h-11",
        md: "min-h-11 py-2 px-5 text-base",
        lg: "min-h-13 py-2 px-7 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof button> & {
    /** Render the child element instead of a `<button>` (e.g. a Next `Link`). */
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      // A button inside a form defaults to submit; that surprises people.
      type={asChild ? undefined : (type ?? "button")}
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  );
}
