import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { UnauthorizedError, ForbiddenError, NotFoundError } from "@/lib/errors";

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

function apiError(status: number, message: string, details?: unknown) {
  return NextResponse.json({ error: { message, details } }, { status });
}

/**
 * Every Route Handler wraps its body in this. One place decides that a
 * `ZodError` is a 400, an `UnauthorizedError` is a 401, and so on — a
 * handler that forgets a `try/catch` still fails safely instead of leaking
 * a stack trace or a raw 500.
 */
export async function withErrorHandling(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (err) {
    if (err instanceof ZodError) {
      return apiError(400, "Validation failed", err.flatten());
    }
    if (err instanceof UnauthorizedError) {
      return apiError(401, err.message);
    }
    if (err instanceof ForbiddenError) {
      return apiError(403, err.message);
    }
    if (err instanceof NotFoundError) {
      return apiError(404, err.message);
    }

    console.error(err);
    return apiError(500, "Internal server error");
  }
}
