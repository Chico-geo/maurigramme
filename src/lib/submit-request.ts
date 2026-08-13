"use server";

import {
  requestSchema,
  validateFileContents,
  sanitizeFileName,
  errorKeyFor,
  type RequestInput,
  type RequestErrorKey,
  type FileValidationError,
} from "@/lib/validate-request";

export type RequestActionState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<keyof RequestInput, RequestErrorKey>>;
      fileError?: FileValidationError;
    }
  | { status: "success"; data: RequestInput; fileName: string | null };

/**
 * Validates and nothing more — there is no database or email service yet
 * (Phase 08 / no provider chosen), so this Server Action's only job is to be
 * the real security boundary CLAUDE.md §10 requires (never trust client
 * validation or a client-declared file type). On success, the client hands
 * the validated data to a WhatsApp deep link — see ADR-026.
 */
export async function submitProjectRequest(
  _prev: RequestActionState,
  formData: FormData,
): Promise<RequestActionState> {
  const raw = {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    service: formData.get("service"),
    projectType: formData.get("projectType"),
    budget: formData.get("budget"),
    deadline: formData.get("deadline"),
    description: formData.get("description"),
  };

  const parsed = requestSchema.safeParse(raw);

  const file = formData.get("file");
  let fileError: FileValidationError | undefined;
  let fileName: string | null = null;

  if (file instanceof File && file.size > 0) {
    const error = await validateFileContents(file);
    if (error) {
      fileError = error;
    } else {
      fileName = sanitizeFileName(file.name);
    }
  }

  if (!parsed.success || fileError) {
    const fieldErrors: Partial<Record<keyof RequestInput, RequestErrorKey>> = {};
    for (const issue of parsed.error?.issues ?? []) {
      const key = issue.path[0] as keyof RequestInput;
      if (!fieldErrors[key]) {
        fieldErrors[key] = errorKeyFor(key, raw[key as keyof typeof raw]);
      }
    }
    return { status: "error", fieldErrors, fileError };
  }

  return { status: "success", data: parsed.data, fileName };
}
