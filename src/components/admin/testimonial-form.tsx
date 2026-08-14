"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  upsertTestimonialAction,
  type TestimonialFormState,
} from "@/lib/admin/testimonial-actions";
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

type TestimonialRecord = {
  id: string;
  quote: string;
  author: string;
  role: string;
  published: boolean;
};

const initialState: TestimonialFormState = { status: "idle" };

export function TestimonialForm({
  dict,
  testimonial,
  trigger,
}: {
  dict: Dictionary;
  testimonial?: TestimonialRecord;
  trigger: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const action = upsertTestimonialAction.bind(null, testimonial?.id ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.status === "success") closeRef.current?.click();
  }, [state]);

  return (
    <ModalRoot>
      <ModalTrigger asChild>{trigger}</ModalTrigger>
      <ModalContent
        title={
          testimonial ? dict.admin.actions.edit : dict.admin.actions.create
        }
        closeLabel={dict.admin.actions.close}
        className="max-w-xl"
      >
        <form action={formAction} className="space-y-4">
          <Field label={dict.admin.testimonials.quote} required>
            <Textarea
              name="quote"
              defaultValue={testimonial?.quote}
              rows={4}
              required
            />
          </Field>
          <Field label={dict.admin.testimonials.author} required>
            <Input name="author" defaultValue={testimonial?.author} required />
          </Field>
          <Field label={dict.admin.testimonials.role} required>
            <Input name="role" defaultValue={testimonial?.role} required />
          </Field>

          <label className="flex items-center gap-2.5 text-sm text-text-primary">
            <input
              type="checkbox"
              name="published"
              defaultChecked={testimonial?.published ?? false}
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
