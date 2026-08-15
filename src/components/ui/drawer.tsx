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
 *
 * **`inset-y-0`, not `inset-block-0`.** The latter is not a Tailwind utility —
 * it looks like one and reads correctly, but it compiles to nothing, so the
 * panel had no `top` at all and fell back to its static position: `position:
 * fixed` with `top: 10632px`, i.e. ten thousand pixels below the viewport.
 * The overlay still dimmed the page, so the drawer looked like it opened and
 * did nothing. Nothing is lost by using the physical pair here: the block axis
 * runs top-to-bottom in every locale this site serves, and pinning both edges
 * is symmetric regardless.
 */
const sides = {
  start: [
    "inset-y-0 start-0 h-full w-[min(22rem,85vw)] border-e",
    "data-[state=closed]:translate-x-[calc(-100%*var(--mg-dir))]",
  ],
  end: [
    "inset-y-0 end-0 h-full w-[min(22rem,85vw)] border-s",
    "data-[state=closed]:translate-x-[calc(100%*var(--mg-dir))]",
  ],
  bottom: [
    "inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-xl border-t",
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
