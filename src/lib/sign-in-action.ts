"use server";

import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { loginSchema } from "@/lib/schemas/auth";
import { isRateLimited } from "@/lib/rate-limit";

export type SignInState = { status: "idle" } | { status: "error" } | { status: "rate_limited" };

// Must match `auth.ts`'s `authorize()` — this is only a read-only peek at
// the same bucket, so the limit checked here has to agree with the limit
// that actually counts attempts against it.
const MAX_ATTEMPTS = 5;

/**
 * `callbackUrl` arrives from a URL search param a visitor controls
 * (`/sign-in?callbackUrl=...`) — Auth.js's default `redirect` callback
 * already restricts `redirectTo` to same-origin, but that's an implicit
 * library default, not something this code asserts. Rejecting anything
 * that isn't an internal path here means the open-redirect protection
 * doesn't depend on a default nobody explicitly configured.
 */
function isSafeRedirect(path: string): boolean {
  return path.startsWith("/") && !path.startsWith("//") && !path.includes("://");
}

export async function signInAction(
  _prev: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { status: "error" };

  // The actual counter lives in `auth.ts`'s `authorize()` — it is the one
  // path every credentials attempt passes through, including a direct POST
  // to Auth.js's own `/api/auth/callback/credentials` that never touches this
  // Server Action. This is a read-only pre-check purely for a distinct
  // "rate limited" message instead of a generic "wrong credentials" one; it
  // must not itself consume an attempt (see `isRateLimited`'s doc comment),
  // or a real form submission would count twice against the same limit.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const emailLimited = isRateLimited(`signin:email:${parsed.data.email.toLowerCase()}`, MAX_ATTEMPTS);
  const ipLimited = isRateLimited(`signin:ip:${ip}`, MAX_ATTEMPTS * 4);
  if (emailLimited || ipLimited) return { status: "rate_limited" };

  const requestedCallback = String(formData.get("callbackUrl") || "");
  const redirectTo = isSafeRedirect(requestedCallback) ? requestedCallback : "/ar/admin";

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo,
    });
    return { status: "idle" };
  } catch (err) {
    // `signIn` throws Next's internal redirect signal on success — only an
    // actual `AuthError` (bad credentials) is ours to handle here.
    if (err instanceof AuthError) return { status: "error" };
    throw err;
  }
}
