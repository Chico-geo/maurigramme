import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const widths = {
  content: "max-w-content", // long-form reading measure
  page: "max-w-page", // default page gutter
  wide: "max-w-wide", // full-bleed sections on large screens
} as const;

export function Container({
  className,
  width = "page",
  ...props
}: ComponentProps<"div"> & { width?: keyof typeof widths }) {
  return (
    <div
      className={cn("mx-auto w-full px-5 md:px-8", widths[width], className)}
      {...props}
    />
  );
}
