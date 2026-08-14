"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  ModalRoot,
  ModalTrigger,
  ModalContent,
  ModalClose,
} from "@/components/ui/modal";
import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";

export function ConfirmDeleteButton({
  action,
  dict,
  label,
}: {
  /** A Server Action already bound to the row's id — see e.g. delete-service-action.ts. */
  action: () => Promise<void>;
  dict: Dictionary;
  /** Accessible name for the trigger, e.g. "Delete {title}". */
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  return (
    <ModalRoot open={open} onOpenChange={setOpen}>
      <ModalTrigger asChild>
        <IconButton label={label} variant="ghost" size="sm">
          <Trash2 aria-hidden="true" className="text-status-danger" />
        </IconButton>
      </ModalTrigger>
      <ModalContent
        title={dict.admin.actions.confirmDeleteTitle}
        description={dict.admin.actions.confirmDeleteBody}
        closeLabel={dict.admin.actions.close}
      >
        <div className="flex justify-end gap-3">
          <ModalClose asChild>
            <Button variant="ghost">{dict.admin.actions.cancel}</Button>
          </ModalClose>
          <Button
            variant="outline"
            className="border-status-danger text-status-danger hover:bg-status-danger/10"
            disabled={isPending}
            onClick={() =>
              startTransition(async () => {
                await action();
                setOpen(false);
              })
            }
          >
            {isPending ? dict.admin.actions.saving : dict.admin.actions.delete}
          </Button>
        </div>
      </ModalContent>
    </ModalRoot>
  );
}
