"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  upsertSoftwareAction,
  type SoftwareFormState,
} from "@/lib/admin/software-actions";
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

type SoftwareRecord = {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  logo: string;
  version: string;
  licenseType: "PERPETUAL" | "SUBSCRIPTION";
  duration: "MONTH" | "YEAR" | "LIFETIME";
  price: number;
  availability: "IN_STOCK" | "MADE_TO_ORDER" | "UNAVAILABLE";
  overview: string;
  features: unknown;
  requirements: unknown;
  screenshots: unknown;
  published: boolean;
};

type Category = { id: string; name: string };

const initialState: SoftwareFormState = { status: "idle" };
const licenseTypes = ["PERPETUAL", "SUBSCRIPTION"] as const;
const durations = ["MONTH", "YEAR", "LIFETIME"] as const;
const availabilities = ["IN_STOCK", "MADE_TO_ORDER", "UNAVAILABLE"] as const;

function toLines(value: unknown): string {
  return Array.isArray(value) ? (value as string[]).join("\n") : "";
}

export function SoftwareForm({
  dict,
  categories,
  product,
  trigger,
}: {
  dict: Dictionary;
  categories: readonly Category[];
  product?: SoftwareRecord;
  trigger: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const action = upsertSoftwareAction.bind(null, product?.id ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.status === "success") closeRef.current?.click();
  }, [state]);

  return (
    <ModalRoot>
      <ModalTrigger asChild>{trigger}</ModalTrigger>
      <ModalContent
        title={product ? dict.admin.actions.edit : dict.admin.actions.create}
        closeLabel={dict.admin.actions.close}
        className="max-w-xl"
      >
        <form action={formAction} className="space-y-4">
          <Field label={dict.admin.software.name} required>
            <Input name="name" defaultValue={product?.name} required />
          </Field>
          <Field label={dict.admin.services.slug} required>
            <Input
              name="slug"
              defaultValue={product?.slug}
              pattern="[a-z0-9](-?[a-z0-9])*"
              required
            />
          </Field>
          <Field label={dict.admin.portfolio.category} required>
            <NativeSelect
              name="categoryId"
              defaultValue={product?.categoryId ?? ""}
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
          <Field label="Logo path" required>
            <Input
              name="logo"
              defaultValue={product?.logo ?? "/software/placeholder.svg"}
              required
            />
          </Field>
          <Field label={dict.admin.software.version} required>
            <Input name="version" defaultValue={product?.version} required />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label={dict.admin.software.licenseType} required>
              <NativeSelect
                name="licenseType"
                defaultValue={product?.licenseType ?? "PERPETUAL"}
                required
              >
                {licenseTypes.map((t) => (
                  <option key={t} value={t}>
                    {
                      dict.software.licenseTypes[
                        t === "PERPETUAL" ? "perpetual" : "subscription"
                      ]
                    }
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field label={dict.admin.software.duration} required>
              <NativeSelect
                name="duration"
                defaultValue={product?.duration ?? "YEAR"}
                required
              >
                {durations.map((d) => (
                  <option key={d} value={d}>
                    {
                      dict.software.durations[
                        d === "MONTH"
                          ? "month"
                          : d === "YEAR"
                            ? "year"
                            : "lifetime"
                      ]
                    }
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label={dict.admin.software.price} required>
              <Input
                name="price"
                type="number"
                defaultValue={product?.price ?? 0}
                required
              />
            </Field>
            <Field label={dict.admin.software.availability} required>
              <NativeSelect
                name="availability"
                defaultValue={product?.availability ?? "UNAVAILABLE"}
                required
              >
                {availabilities.map((a) => (
                  <option key={a} value={a}>
                    {
                      dict.software.availability[
                        a === "IN_STOCK"
                          ? "in-stock"
                          : a === "MADE_TO_ORDER"
                            ? "made-to-order"
                            : "unavailable"
                      ]
                    }
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
          <Field label={dict.admin.software.overview} required>
            <Textarea
              name="overview"
              defaultValue={product?.overview}
              rows={3}
              required
            />
          </Field>
          <Field label={dict.services.featuresLabel}>
            <Textarea
              name="features"
              defaultValue={toLines(product?.features)}
              rows={3}
            />
          </Field>
          <Field label={dict.software.requirementsLabel}>
            <Textarea
              name="requirements"
              defaultValue={toLines(product?.requirements)}
              rows={3}
            />
          </Field>
          <Field label={dict.software.screenshotsLabel}>
            <Textarea
              name="screenshots"
              defaultValue={toLines(product?.screenshots)}
              rows={2}
            />
          </Field>

          <label className="flex items-center gap-2.5 text-sm text-text-primary">
            <input
              type="checkbox"
              name="published"
              defaultChecked={product?.published ?? false}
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
