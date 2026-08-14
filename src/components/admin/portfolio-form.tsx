"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  upsertPortfolioAction,
  type PortfolioFormState,
} from "@/lib/admin/portfolio-actions";
import {
  ModalRoot,
  ModalTrigger,
  ModalContent,
  ModalClose,
} from "@/components/ui/modal";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";

type PortfolioRecord = {
  id: string;
  slug: string;
  categoryId: string;
  title: string;
  span: "WIDE" | "TALL" | "STANDARD";
  challenge: string | null;
  solution: string | null;
  process: string | null;
  result: string | null;
  gallery: unknown;
  published: boolean;
};

type Category = { id: string; name: string };

const initialState: PortfolioFormState = { status: "idle" };
const spans = ["STANDARD", "WIDE", "TALL"] as const;

export function PortfolioForm({
  dict,
  categories,
  project,
  trigger,
}: {
  dict: Dictionary;
  categories: readonly Category[];
  project?: PortfolioRecord;
  trigger: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const action = upsertPortfolioAction.bind(null, project?.id ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.status === "success") closeRef.current?.click();
  }, [state]);

  const gallery = Array.isArray(project?.gallery)
    ? (project.gallery as string[]).join("\n")
    : "";

  return (
    <ModalRoot>
      <ModalTrigger asChild>{trigger}</ModalTrigger>
      <ModalContent
        title={project ? dict.admin.actions.edit : dict.admin.actions.create}
        closeLabel={dict.admin.actions.close}
        className="max-w-xl"
      >
        <form action={formAction} className="space-y-4">
          <Field label={dict.admin.portfolio.projectTitle} required>
            <Input name="title" defaultValue={project?.title} required />
          </Field>
          <Field label={dict.admin.services.slug} required>
            <Input
              name="slug"
              defaultValue={project?.slug}
              pattern="[a-z0-9](-?[a-z0-9])*"
              required
            />
          </Field>
          <Field label={dict.admin.portfolio.category} required>
            <NativeSelect
              name="categoryId"
              defaultValue={project?.categoryId ?? ""}
              required
            >
              <option value="" disabled>
                {dict.admin.portfolio.category}
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label={dict.admin.portfolio.span} required>
            <NativeSelect
              name="span"
              defaultValue={project?.span ?? "STANDARD"}
              required
            >
              {spans.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label={dict.admin.portfolio.challenge}>
            <Textarea
              name="challenge"
              defaultValue={project?.challenge ?? ""}
              rows={2}
            />
          </Field>
          <Field label={dict.admin.portfolio.solution}>
            <Textarea
              name="solution"
              defaultValue={project?.solution ?? ""}
              rows={2}
            />
          </Field>
          <Field label={dict.admin.portfolio.process}>
            <Textarea
              name="process"
              defaultValue={project?.process ?? ""}
              rows={2}
            />
          </Field>
          <Field label={dict.admin.portfolio.result}>
            <Textarea
              name="result"
              defaultValue={project?.result ?? ""}
              rows={2}
            />
          </Field>
          <Field label="Gallery (one image path per line)">
            <Textarea name="gallery" defaultValue={gallery} rows={3} />
          </Field>

          <label className="flex items-center gap-2.5 text-sm text-text-primary">
            <input
              type="checkbox"
              name="published"
              defaultChecked={project?.published ?? false}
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
