"use server";

import { headers } from "next/headers";
import {
  requestSchema,
  validateFileContents,
  sanitizeFileName,
  errorKeyFor,
  type RequestInput,
  type RequestErrorKey,
  type FileValidationError,
} from "@/lib/validate-request";
import { createHmac } from "node:crypto";
import { checkRateLimit } from "@/lib/rate-limit";

export type RequestActionState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<keyof RequestInput, RequestErrorKey>>;
      fileError?: FileValidationError;
    }
  | { status: "rate_limited" }
  | { status: "success"; receipt: string; fileName: string | null };

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

export async function submitProjectRequest(
  _prev: RequestActionState,
  formData: FormData,
): Promise<RequestActionState> {
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (!checkRateLimit(`request:ip:${ip}`, MAX_ATTEMPTS, WINDOW_MS)) {
    return { status: "rate_limited" };
  }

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
    const fieldErrors: Partial<Record<keyof RequestInput, RequestErrorKey>> =
      {};
    for (const issue of parsed.error?.issues ?? []) {
      const key = issue.path[0] as keyof RequestInput;
      if (!fieldErrors[key]) {
        fieldErrors[key] = errorKeyFor(key, raw[key as keyof typeof raw]);
      }
    }
    return { status: "error", fieldErrors, fileError };
  }

  const secret = process.env.MG_WRITE_KEY?.trim();
  const apiKey = process.env.MG_PUBLISHABLE_KEY?.trim();
  const failed = { status: "error", fieldErrors: {} } as const;
  if (!secret || !apiKey) return failed;
  // Same draft + retry returns the original receipt after an ambiguous timeout.
  const draft = String(formData.get("draft") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(draft)) return failed;
  const hash = createHmac("sha256", secret)
    .update(draft)
    .update(JSON.stringify(parsed.data))
    .update(fileName ?? "")
    .update(fileBuffer ?? "")
    .digest("hex");
  const ticket =
    hash.slice(0, 8) +
    "-" +
    hash.slice(8, 12) +
    "-" +
    hash.slice(12, 16) +
    "-" +
    hash.slice(16, 20) +
    "-" +
    hash.slice(20, 32);
  try {
    const response = await fetch(
      "https://ltpasimvallrfgeudloz.supabase.co/rest/v1/rpc/maurigramme_receive",
      {
        redirect: "error",
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
        headers: {
          apikey: apiKey,
          "x-mg-write": secret,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticket,
          bucket_key: createHmac("sha256", secret).update(ip).digest("hex"),
          record_data: parsed.data,
          file_name: fileName,
          file_data: fileBuffer?.toString("base64") ?? null,
        }),
      },
    );
    if (!response.ok) return failed;
    const receipt: unknown = await response.json();
    if (receipt === "limited") return { status: "rate_limited" };
    if (receipt !== ticket) return failed;
    return { status: "success", receipt, fileName };
  } catch {
    return failed;
  }
}
