"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Wraps a control with its label, helper text and error.
 *
 * Placeholder-only labels are an accessibility failure and a usability one —
 * the label vanishes the moment the user types. `Field` makes the visible
 * label the path of least resistance, and wires `aria-describedby` /
 * `aria-invalid` so the error is announced, not just coloured.
 */

type FieldContext = {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
};

const Ctx = createContext<FieldContext | null>(null);

export function useField() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Form controls must be rendered inside <Field>.");
  return ctx;
}

export function Field({
  label,
  helper,
  error,
  required,
  className,
  children,
}: {
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  const controlId = `${id}-control`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  // Error wins: pointing at both reads the stale helper after a failure.
  const describedBy = error ? errorId : helper ? helperId : undefined;

  return (
    <Ctx.Provider value={{ controlId, describedBy, invalid: Boolean(error) }}>
      <div className={cn("flex flex-col gap-2", className)}>
        <label
          htmlFor={controlId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
          {required && (
            <span className="ms-1 text-status-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {children}

        {helper && !error && (
          <p id={helperId} className="text-sm text-text-subtle">
            {helper}
          </p>
        )}

        {error && (
          <p id={errorId} className="text-sm text-status-danger" role="alert">
            {error}
          </p>
        )}
      </div>
    </Ctx.Provider>
  );
}
