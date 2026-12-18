"use client";

import { useTransition, useRef, useState, type ChangeEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { services } from "@/content/services";
import { budgetRanges, deadlineOptions } from "@/content/request";
import { websiteTypes } from "@/content/web-development";
import { validateFileShape } from "@/lib/validate-request";
import { submitProjectRequest } from "@/lib/submit-request";
import { whatsappContextUrl } from "@/lib/whatsapp";
import type { RequestActionState } from "@/lib/submit-request";
import { cn } from "@/lib/cn";

import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RequestReview } from "@/components/sections/request-review";
import { RequestSuccess } from "@/components/sections/request-success";

const steps = ["contact", "project", "attachment"] as const;
const contactFields = ["fullName", "email", "phone"] as const;
const projectFields = [
  "service",
  "projectType",
  "budget",
  "deadline",
  "description",
] as const;

export function RequestForm({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const [state, setState] = useState<RequestActionState>({ status: "idle" });
  const [isPending, startTransition] = useTransition();
  const [service, setService] = useState("");
  const draft = useRef("");
  function move(next: number) {
    setStep(next);
    setState({ status: "idle" });
    requestAnimationFrame(() => {
      const title = formRef.current?.querySelector<HTMLElement>("[data-step]");
      title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: "start" });
    });
  }
  const [step, setStep] = useState(0);
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [reviewData, setReviewData] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  if (state.status === "success") {
    return (
      <RequestSuccess
        locale={locale}
        dict={dict}
        receipt={state.receipt}
        fileName={state.fileName}
        onReset={() => window.location.reload()}
      />
    );
  }

  function readForm() {
    return new FormData(formRef.current!);
  }

  function validateStep(fields: readonly string[]) {
    const fd = readForm();
    const errors: Record<string, string> = {};

    for (const f of fields) {
      const value = fd.get(f);
      const str = typeof value === "string" ? value.trim() : "";
      if (f === "phone" || f === "email") {
        if (
          !str &&
          (String(fd.get("email")).trim() || String(fd.get("phone")).trim())
        )
          continue;
        if (!str) {
          errors[f] = dict.request.one;
          continue;
        }
      }
      if (f === "fullName" && str && str.length < 2) {
        errors[f] = dict.request.errors.tooShort;
        continue;
      }
      if (!str) {
        errors[f] = dict.request.errors.required;
      } else if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
        errors[f] = dict.request.errors.invalidEmail;
      } else if (f === "phone" && str.replace(/\D/g, "").length < 6) {
        errors[f] = dict.request.errors.invalidPhone;
      } else if (f === "description" && str.length < 20) {
        errors[f] = dict.request.errors.tooShort;
      }
    }

    setStepErrors(errors);
    const first = Object.keys(errors)[0];
    if (first)
      requestAnimationFrame(() => {
        const field = formRef.current?.elements.namedItem(first);
        if (field instanceof HTMLElement) field.focus();
      });
    return Object.keys(errors).length === 0;
  }

  function handleNext() {
    const fields = step === 0 ? contactFields : projectFields;
    if (!validateStep(fields)) return;

    if (step === 1) {
      const fd = readForm();
      const snapshot: Record<string, string> = {};
      for (const f of [...contactFields, ...projectFields]) {
        snapshot[f] = String(fd.get(f) ?? "");
      }
      setReviewData(snapshot);
    }

    move(step + 1);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setFileName(null);
      setFileError(null);
      return;
    }
    const error = validateFileShape(file);
    setState({ status: "idle" });
    setFileError(error ? dict.request.errors[error] : null);
    setFileName(error ? null : file.name);
  }

  const activeErrorMessage =
    state.status === "rate_limited"
      ? dict.request.errors.tooManyAttempts
      : state.status === "error"
        ? state.fileError
          ? dict.request.errors[state.fileError]
          : dict.request.errors.generic
        : null;

  return (
    <form
      ref={formRef}
      onSubmit={(event) => {
        event.preventDefault();
        if (step < 2) {
          handleNext();
          return;
        }
        if (fileError || isPending) return;
        const fd = readForm();
        draft.current ||= crypto.randomUUID();
        fd.set("draft", draft.current);
        startTransition(async () => {
          try {
            const result = await submitProjectRequest({ status: "idle" }, fd);
            if (
              result.status === "error" &&
              Object.keys(result.fieldErrors).length
            ) {
              const errors = Object.fromEntries(
                Object.entries(result.fieldErrors).map(([key, value]) => [
                  key,
                  dict.request.errors[value],
                ]),
              );
              const first = Object.keys(errors)[0];
              setStepErrors(errors);
              setStep(contactFields.some((field) => field === first) ? 0 : 1);
              requestAnimationFrame(() => {
                const control = formRef.current?.elements.namedItem(first);
                if (control instanceof HTMLElement) control.focus();
              });
            }
            setState(result);
          } catch {
            setState({ status: "error", fieldErrors: {} });
          }
        });
      }}
      noValidate
      className="mx-auto max-w-2xl"
    >
      <p className="mb-5 text-sm text-text-muted">{dict.request.privacy}</p>
      <ol className="flex items-center gap-2" aria-label={dict.request.title}>
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-pill text-sm font-medium",
                i <= step
                  ? "bg-accent-premium text-text-on-accent"
                  : "bg-surface-inset text-text-subtle",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "hidden text-sm sm:block",
                i === step ? "text-text-primary" : "text-text-subtle",
              )}
            >
              {dict.request.steps[s]}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-border-subtle"
              />
            )}
          </li>
        ))}
      </ol>
      <p
        data-step
        tabIndex={-1}
        className="mt-3 text-sm text-text-muted"
        aria-live="polite"
      >
        {dict.request.stepOf
          .replace("{current}", String(step + 1))
          .replace("{total}", String(steps.length))}
        {" — "}
        {dict.request.steps[steps[step]]}
      </p>

      <div className={cn("mt-10 space-y-5", step !== 0 && "hidden")}>
        <Field
          label={dict.request.fields.fullName}
          required
          error={stepErrors.fullName}
        >
          <Input
            name="fullName"
            maxLength={120}
            autoComplete="name"
            placeholder={dict.request.placeholders.fullName}
          />
        </Field>
        <Field
          label={dict.request.fields.email}
          helper={dict.request.one}
          error={stepErrors.email}
        >
          <Input
            type="email"
            name="email"
            maxLength={200}
            autoComplete="email"
            placeholder={dict.request.placeholders.email}
          />
        </Field>
        <Field label={dict.request.fields.phone} error={stepErrors.phone}>
          <Input
            type="tel"
            name="phone"
            maxLength={30}
            autoComplete="tel"
            placeholder={dict.request.placeholders.phone}
          />
        </Field>
      </div>

      <div className={cn("mt-10 space-y-5", step !== 1 && "hidden")}>
        <Field
          label={dict.request.fields.service}
          required
          error={stepErrors.service}
        >
          <NativeSelect
            name="service"
            defaultValue=""
            onChange={(e) => setService(e.target.value)}
          >
            <option value="" disabled>
              {dict.request.selectService}
            </option>
            {services[locale].map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field
          label={dict.request.fields.projectType}
          required
          error={stepErrors.projectType}
        >
          <NativeSelect key={service} name="projectType" defaultValue="">
            <option value="" disabled>
              {dict.request.selectProjectType}
            </option>
            {service === "web-development" &&
              websiteTypes.map((t) => (
                <option key={t} value={t}>
                  {dict.webDevelopment.types[t]}
                </option>
              ))}
            {service && service !== "web-development" && (
              <option value="service">
                {services[locale].find((item) => item.slug === service)?.title}
              </option>
            )}
            <option value="other">{dict.request.other}</option>
          </NativeSelect>
        </Field>
        <Field
          label={dict.request.fields.budget}
          required
          error={stepErrors.budget}
        >
          <NativeSelect name="budget" defaultValue="">
            <option value="" disabled>
              {dict.request.selectBudget}
            </option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {dict.request.budgetRanges[b]}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field
          label={dict.request.fields.deadline}
          required
          error={stepErrors.deadline}
        >
          <NativeSelect name="deadline" defaultValue="">
            <option value="" disabled>
              {dict.request.selectDeadline}
            </option>
            {deadlineOptions.map((d) => (
              <option key={d} value={d}>
                {dict.request.deadlineOptions[d]}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field
          label={dict.request.fields.description}
          required
          error={stepErrors.description}
        >
          <Textarea
            name="description"
            maxLength={2000}
            placeholder={dict.request.placeholders.description}
          />
        </Field>
      </div>

      <div className={cn("mt-10 space-y-6", step !== 2 && "hidden")}>
        <Field
          label={dict.request.fields.file}
          helper={dict.request.fileHint}
          error={fileError ?? undefined}
        >
          <input
            type="file"
            name="file"
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
            onChange={handleFileChange}
            className="w-full rounded-md border border-border-strong bg-surface-inset px-3.5 py-2.5 text-sm text-text-muted file:me-3 file:rounded-sm file:border-0 file:bg-accent-premium file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-text-on-accent"
          />
        </Field>
        {fileName && <p className="text-sm text-text-muted">📎 {fileName}</p>}

        {step === 2 && (
          <RequestReview dict={dict} locale={locale} data={reviewData} />
        )}
      </div>

      {activeErrorMessage && (
        <p role="alert" className="mt-6 text-sm text-status-danger">
          {activeErrorMessage}{" "}
          <a
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsappContextUrl({ type: "general" }, locale)}
          >
            {dict.request.success.whatsappCta}
          </a>
        </p>
      )}

      <div className="mt-9 flex items-center justify-between gap-4">
        {step > 0 ? (
          <Button
            type="button"
            variant="ghost"
            disabled={isPending}
            onClick={() => move(step - 1)}
          >
            {dict.request.back}
          </Button>
        ) : (
          <span />
        )}

        {step < steps.length - 1 ? (
          <Button type="button" size="lg" onClick={handleNext}>
            {dict.request.next}
          </Button>
        ) : (
          <MagneticButton
            type="submit"
            size="lg"
            disabled={isPending || Boolean(fileError)}
          >
            {isPending ? dict.request.submitting : dict.request.submit}
          </MagneticButton>
        )}
      </div>
    </form>
  );
}
