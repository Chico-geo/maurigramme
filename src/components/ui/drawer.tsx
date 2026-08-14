"use client";

import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "@/components/ui/icon-button";
import { ModalOverlay } from "@/components/ui/modal";

export const DrawerRoot = D.Root;
export const DrawerTrigger = D.Trigger;
export const DrawerClose = D.Close;

/**
 * Sides are *logical*, not physical. `start` is the left edge in French and
 * English and the right edge in Arabic, and the slide-in transform follows,
 * because the offset is multiplied by `--mg-dir` (see globals.css).
 */
const sides = {
  start: [
    "inset-block-0 start-0 h-full w-[min(22rem,85vw)] border-e",
    "data-[state=closed]:translate-x-[calc(-100%*var(--mg-dir))]",
  ],
  end: [
    "inset-block-0 end-0 h-full w-[min(22rem,85vw)] border-s",
    "data-[state=closed]:translate-x-[calc(100%*var(--mg-dir))]",
  ],
  bottom: [
    "inset-inline-0 bottom-0 max-h-[85vh] w-full rounded-t-xl border-t",
    "data-[state=closed]:translate-y-full",
  ],
} as const;

export function DrawerContent({
  className,
  children,
  side = "end",
  title,
  closeLabel,
  ...props
}: ComponentProps<typeof D.Content> & {
  side?: keyof typeof sides;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  return (
    <D.Portal>
      <ModalOverlay />
      <D.Content
        className={cn(
          "fixed z-(--z-modal) flex flex-col",
          "border-border-subtle bg-surface-overlay shadow-overlay",
          "transition-transform duration-(--duration-normal) ease-(--ease-out-expo)",
          sides[side],
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border-subtle p-5">
          <D.Title className="text-lg font-semibold text-text-primary">
            {title}
          </D.Title>
          <D.Close asChild>
            <IconButton label={closeLabel} size="sm">
              <X aria-hidden="true" />
            </IconButton>
          </D.Close>
        </div>
        <D.Description className="sr-only">{title}</D.Description>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </D.Content>
    </D.Portal>
  );
}
