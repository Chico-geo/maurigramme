import { Plus, Pencil } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";

/**
 * Shared `Modal`/`Drawer` triggers, reused across every admin resource form.
 * Both spread `...props` through to the underlying element — required for
 * Radix's `asChild`/`Slot` composition to attach its `onClick`/`ref`; a
 * trigger that only destructures the props it cares about silently drops
 * the click handler and the trigger does nothing (caught in the Services
 * screen: `Slot` clones its props onto the *immediate* child, which must
 * forward them all the way down to a real DOM element).
 */
export function CreateTrigger({
  label,
  ...props
}: { label: string } & ComponentProps<"button">) {
  return (
    <Button {...props}>
      <Plus aria-hidden="true" className="size-4" />
      {label}
    </Button>
  );
}

export function EditTrigger({
  label,
  ...props
}: { label: string } & ComponentProps<"button">) {
  return (
    <IconButton label={label} variant="ghost" size="sm" {...props}>
      <Pencil aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
