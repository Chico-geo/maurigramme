"use client";

import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "@/components/ui/icon-button";

/**
 * Radix Dialog handles the parts that are easy to get wrong: focus trap,
 * focus restore on close, `aria-modal`, escape handling and scroll lock.
 */

export const ModalRoot = D.Root;
export const ModalTrigger = D.Trigger;
export const ModalClose = D.Close;

export function ModalOverlay({
  className,
  ...props
}: ComponentProps<typeof D.Overlay>) {
  return (
    <D.Overlay
      className={cn(
        "fixed inset-0 z-(--z-overlay) bg-obsidian/80",
        "data-[state=open]:animate-[mg-fade-in_var(--duration-normal)_var(--ease-out-expo)]",
        className,
      )}
      {...props}
    />
  );
}

export function ModalContent({
  className,
  children,
  title,
  description,
  closeLabel,
  ...props
}: ComponentProps<typeof D.Content> & {
  title: string;
  description?: string;
  /** Localised accessible name for the close control. */
  closeLabel: string;
  children: ReactNode;
}) {
  return (
    <D.Portal>
      <ModalOverlay />
      <D.Content
        className={cn(
          // `left-1/2` is deliberate rather than `start-1/2`: centring is
          // symmetric, and a logical inset here would need the translate to
          // flip with it, which it does not — so the logical form would be the
          // broken one in RTL.
          "fixed left-1/2 top-1/2 z-(--z-modal) -translate-x-1/2 -translate-y-1/2",
          // `100%`, not `100vw` (CLAUDE.md §9). A fixed element's containing
          // block is the viewport, so this is the same width — but `100vw`
          // additionally counts any horizontal overflow already on the page,
          // letting the panel widen the document and then re-measure against
          // its own damage.
          "w-[calc(100%-2rem)] max-w-lg rounded-lg",
          "max-h-[85vh] overflow-y-auto",
          "border border-border-subtle bg-surface-overlay p-6 shadow-overlay",
          "data-[state=open]:animate-[mg-scale-in_var(--duration-normal)_var(--ease-out-expo)]",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-4">
          <D.Title className="text-2xl font-semibold text-text-primary">
            {title}
          </D.Title>
          <D.Close asChild>
            <IconButton label={closeLabel} size="sm" className="-me-1 -mt-1">
              <X aria-hidden="true" />
            </IconButton>
          </D.Close>
        </div>

        {description ? (
          <D.Description className="mt-2 text-base text-text-muted">
            {description}
          </D.Description>
        ) : (
          // Radix warns without a description; this satisfies it silently.
          <D.Description className="sr-only">{title}</D.Description>
        )}

        <div className="mt-6">{children}</div>
      </D.Content>
    </D.Portal>
  );
}
