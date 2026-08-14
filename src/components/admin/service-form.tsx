"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  upsertServiceAction,
  type ServiceFormState,
} from "@/lib/admin/service-actions";
import {
  ModalRoot,
  ModalTrigger,
  ModalContent,
  ModalClose,
} from "@/components/ui/modal";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type ServiceRecord = {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  deliverables: unknown;
  published: boolean;
};

const initialState: ServiceFormState = { status: "idle" };

export function ServiceForm({
  dict,
  service,
  trigger,
}: {
  dict: Dictionary;
  /** Omit to create a new service. */
  service?: ServiceRecord;
  trigger: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const action = upsertServiceAction.bind(null, service?.slug ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);

  // A successful save closes the modal — driven imperatively through Radix's
  // own close button rather than controlled `open` state, so there is no
  // setState call inside the effect itself (react-hooks/set-state-in-effect).
  useEffect(() => {
    if (state.status === "success") closeRef.current?.click();
  }, [state]);

  const deliverables = Array.isArray(service?.deliverables)
    ? (service.deliverables as string[]).join("\n")
    : "";

  return (
    <ModalRoot>
      <ModalTrigger asChild>{trigger}</ModalTrigger>
      <ModalContent
        title={service ? dict.admin.actions.edit : dict.admin.actions.create}
        closeLabel={dict.admin.actions.close}
        className="max-w-xl"
      >
        <form action={formAction} className="space-y-4">
          <Field label={dict.admin.services.slug} required>
            <Input
              name="slug"
              defaultValue={service?.slug}
              pattern="[a-z0-9](-?[a-z0-9])*"
              required
            />
          </Field>
          <Field label={dict.admin.services.serviceTitle} required>
            <Input name="title" defaultValue={service?.title} required />
          </Field>
          <Field label={dict.admin.services.icon} required>
            <Input name="icon" defaultValue={service?.icon} required />
          </Field>
          <Field label={dict.admin.services.summary} required>
            <Textarea
              name="summary"
              defaultValue={service?.summary}
              rows={3}
              required
            />
          </Field>
          <Field label={dict.admin.services.deliverables} required>
            <Textarea
              name="deliverables"
              defaultValue={deliverables}
              rows={4}
              required
            />
          </Field>

          <label className="flex items-center gap-2.5 text-sm text-text-primary">
            <input
              type="checkbox"
              name="published"
              defaultChecked={service?.published ?? true}
              className="size-4 rounded-sm border-border-strong accent-accent-premium"
            />
            {dict.admin.actions.published}
          </label>

          {state.status === "error" && (
            <p role="alert" className="text-sm text-status-danger">
              {state.message}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <ModalClose asChild>
              <Button type="button" variant="ghost">
                {dict.admin.actions.cancel}
              </Button>
            </ModalClose>
            {/* Invisible — exists only so the success effect above can
                trigger Radix's own close handling via a real click. */}
            <ModalClose
              ref={closeRef}
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
            />
            <Button type="submit" disabled={isPending}>
              {isPending ? dict.admin.actions.saving : dict.admin.actions.save}
            </Button>
          </div>
        </form>
      </ModalContent>
    </ModalRoot>
  );
}
