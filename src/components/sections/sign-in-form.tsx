"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries";
import { signInAction, type SignInState } from "@/lib/sign-in-action";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const initialState: SignInState = { status: "idle" };

export function SignInForm({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const [state, formAction, isPending] = useActionState(
    signInAction,
    initialState,
  );
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || `/${locale}/admin`;

  return (
    <form action={formAction} className="mx-auto max-w-sm space-y-5">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <Field label={dict.auth.email} required>
        <Input type="email" name="email" autoComplete="email" required />
      </Field>

      <Field label={dict.auth.password} required>
        <Input
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </Field>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-status-danger">
          {dict.auth.invalidCredentials}
        </p>
      )}

      {state.status === "rate_limited" && (
        <p role="alert" className="text-sm text-status-danger">
          {dict.auth.tooManyAttempts}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? dict.auth.signingIn : dict.auth.signIn}
      </Button>
    </form>
  );
}
