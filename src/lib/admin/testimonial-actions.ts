"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireAdmin } from "@/lib/authz";
import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "@/lib/services/testimonial-catalog";

export type TestimonialFormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

export async function upsertTestimonialAction(
  id: string | null,
  _prev: TestimonialFormState,
  formData: FormData,
): Promise<TestimonialFormState> {
  await requireAdmin();

  const input = {
    quote: String(formData.get("quote") ?? ""),
    author: String(formData.get("author") ?? ""),
    role: String(formData.get("role") ?? ""),
    // Publishing a testimonial is a deliberate, explicit act (ADR-022) —
    // defaulting the checkbox to unchecked means a new one never goes live
    // by accident.
    published: formData.get("published") === "on",
  };

  try {
    if (id) await updateTestimonial(id, input);
    else await createTestimonial(input);
  } catch (err) {
    if (err instanceof ZodError) return { status: "error", message: err.issues[0]?.message ?? "Invalid input" };
    throw err;
  }

  revalidatePath("/[lang]/admin/testimonials", "page");
  return { status: "success" };
}

export async function deleteTestimonialAction(id: string) {
  await requireAdmin();
  await deleteTestimonial(id);
  revalidatePath("/[lang]/admin/testimonials", "page");
}
