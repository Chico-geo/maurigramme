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
import { prisma } from "@/lib/prisma";
import { storage } from "@/lib/storage";

export type RequestActionState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<keyof RequestInput, RequestErrorKey>>;
      fileError?: FileValidationError;
    }
  | { status: "success"; data: RequestInput; fileName: string | null };

/**
 * Validation is the real security boundary (CLAUDE.md §10: never trust
 * client validation or a client-declared file type) — the server re-checks
 * every field and re-sniffs the file's magic bytes regardless of what the
 * client already checked.
 *
 * On success, this now also persists a `ProjectRequest` (and `File`, if one
 * was attached) — closing the gap ADR-026 flagged before Phase 08's
 * database existed. The client still hands the validated data to a
 * WhatsApp deep link; persistence is additive, not a replacement, and a
 * failure to persist never blocks that handoff — an admin-visible record
 * is a nice-to-have today, not yet the primary path.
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
  let fileBuffer: Buffer | null = null;

  if (file instanceof File && file.size > 0) {
    const error = await validateFileContents(file);
    if (error) {
      fileError = error;
    } else {
      fileName = sanitizeFileName(file.name);
      fileBuffer = Buffer.from(await file.arrayBuffer());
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

  try {
    const service = await prisma.service.findUnique({
      where: { slug: parsed.data.service },
      select: { id: true },
    });

    let fileId: string | undefined;
    if (fileBuffer && fileName && file instanceof File) {
      await storage.put(fileName, fileBuffer);
      const fileRow = await prisma.file.create({
        data: {
          fileName,
          originalName: file.name,
          mimeType: file.type || "application/octet-stream",
          size: file.size,
          path: fileName,
          purpose: "PROJECT_REQUEST",
        },
      });
      fileId = fileRow.id;
    }

    await prisma.projectRequest.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        serviceId: service?.id,
        projectType: parsed.data.projectType,
        budget: parsed.data.budget,
        deadline: parsed.data.deadline,
        description: parsed.data.description,
        fileId,
      },
    });
  } catch (err) {
    // Persistence is additive (see doc comment above) — log and continue
    // to the WhatsApp handoff rather than failing a validated submission.
    console.error("Failed to persist project request:", err);
  }

  return { status: "success", data: parsed.data, fileName };
}
