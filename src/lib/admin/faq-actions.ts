"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireAdmin } from "@/lib/authz";
import { createFaq, updateFaq, deleteFaq } from "@/lib/services/faq-catalog";

export type FaqFormState = { status: "idle" } | { status: "error"; message: string } | { status: "success" };

export async function upsertFaqAction(
  id: string | null,
  _prev: FaqFormState,
  formData: FormData,
): Promise<FaqFormState> {
  await requireAdmin();

  const input = {
    question: String(formData.get("question") ?? ""),
    answer: String(formData.get("answer") ?? ""),
    order: String(formData.get("order") ?? "0"),
    published: formData.get("published") === "on",
  };

  try {
    if (id) await updateFaq(id, input);
    else await createFaq(input);
  } catch (err) {
    if (err instanceof ZodError) return { status: "error", message: err.issues[0]?.message ?? "Invalid input" };
    throw err;
  }

  revalidatePath("/[lang]/admin/faq", "page");
  return { status: "success" };
}

export async function deleteFaqAction(id: string) {
  await requireAdmin();
  await deleteFaq(id);
  revalidatePath("/[lang]/admin/faq", "page");
}
