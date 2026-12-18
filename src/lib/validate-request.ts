import { z } from "zod";
import {
  budgetRanges,
  deadlineOptions,
  acceptedFileTypes,
  maxFileSizeBytes,
} from "@/content/request";
import { websiteTypes } from "@/content/web-development";
import { serviceSlugs } from "@/content/services";

/**
 * Shared between the client form (instant feedback) and the Server Action
 * (the actual gate — CLAUDE.md §10: client validation is a UX affordance,
 * never a control). `service` is checked against the live catalogue rather
 * than baked into the enum, so adding a service never requires touching this
 * file.
 */
export const requestSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(200).or(z.literal("")),
    phone: z
      .string()
      .trim()
      .min(6)
      .max(30)
      .refine((value) => value.replace(/\D/g, "").length >= 6)
      .or(z.literal("")),
    service: z.string().refine((slug) => serviceSlugs.some((s) => s === slug), {
      message: "unknown service",
    }),
    projectType: z.enum([...websiteTypes, "service", "other"]),
    budget: z.enum(budgetRanges),
    deadline: z.enum(deadlineOptions),
    description: z.string().trim().min(20).max(2000),
  })
  .refine((d) => Boolean(d.email || d.phone), { path: ["email"] })
  .refine(
    (d) =>
      d.projectType === "other" ||
      (d.service === "web-development"
        ? d.projectType !== "service"
        : d.projectType === "service"),
    { path: ["projectType"] },
  );

export type RequestInput = z.infer<typeof requestSchema>;

export type RequestErrorKey =
  | "required"
  | "invalidEmail"
  | "invalidPhone"
  | "tooShort";

/**
 * Zod's own issue messages are English and not meant for display — this
 * maps a failed field back to one of the dictionary's error strings so the
 * same four messages serve every locale, on both the client's per-step gate
 * and the server action's authoritative check.
 */
export function errorKeyFor(
  field: keyof RequestInput,
  rawValue: unknown,
): RequestErrorKey {
  const isEmpty = typeof rawValue !== "string" || rawValue.trim() === "";
  if (isEmpty) return "required";
  if (field === "email") return "invalidEmail";
  if (field === "phone") return "invalidPhone";
  return "tooShort";
}

export type FileValidationError = "fileTooLarge" | "fileType";

const allowedExtensions: Record<string, keyof typeof acceptedFileTypes> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Extension + size only — cheap, runs on the client before upload. */
export function validateFileShape(file: File): FileValidationError | null {
  if (file.size > maxFileSizeBytes) return "fileTooLarge";
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext || !(ext in allowedExtensions)) return "fileType";
  return null;
}

/**
 * Magic-byte sniff of the file header. A client can declare any MIME type
 * or rename any file, so this is the check that actually matters — never
 * trust `file.type` (CLAUDE.md §10).
 */
export async function validateFileContents(
  file: File,
): Promise<FileValidationError | null> {
  const shapeError = validateFileShape(file);
  if (shapeError) return shapeError;

  const ext = file.name.split(".").pop()!.toLowerCase();
  const expectedMime = allowedExtensions[ext];
  const signature = acceptedFileTypes[expectedMime];

  const header = new Uint8Array(
    await file.slice(0, signature.length).arrayBuffer(),
  );
  const matches = signature.every((byte, i) => header[i] === byte);

  return matches ? null : "fileType";
}

/**
 * A client-supplied filename is untrusted input: it can carry path
 * separators, HTML-special characters, or an unbounded length. This never
 * gets echoed or stored raw — only this sanitized form does.
 */
export function sanitizeFileName(originalName: string): string {
  const ext =
    originalName
      .split(".")
      .pop()
      ?.toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "bin";
  const stem = originalName
    .slice(0, originalName.length - ext.length - 1)
    .replace(/[^a-zA-Z0-9؀-ۿ _-]/g, "")
    .trim()
    .slice(0, 60)
    .replace(/\s+/g, "-");

  const suffix = crypto.randomUUID().slice(0, 8);
  return `${stem || "attachment"}-${suffix}.${ext}`;
}
