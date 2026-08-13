"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { loginSchema } from "@/lib/schemas/auth";

export type SignInState = { status: "idle" } | { status: "error" };

export async function signInAction(
  _prev: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { status: "error" };

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: String(formData.get("callbackUrl") || "/ar/admin"),
    });
    return { status: "idle" };
  } catch (err) {
    // `signIn` throws Next's internal redirect signal on success — only an
    // actual `AuthError` (bad credentials) is ours to handle here.
    if (err instanceof AuthError) return { status: "error" };
    throw err;
  }
}
