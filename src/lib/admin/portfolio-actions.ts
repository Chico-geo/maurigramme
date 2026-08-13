"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireAdmin } from "@/lib/authz";
import {
  createPortfolioProject,
  updatePortfolioProject,
  deletePortfolioProject,
} from "@/lib/services/portfolio-catalog";

export type PortfolioFormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function upsertPortfolioAction(
  id: string | null,
  _prev: PortfolioFormState,
  formData: FormData,
): Promise<PortfolioFormState> {
  await requireAdmin();

  const input = {
    slug: String(formData.get("slug") ?? ""),
    categoryId: String(formData.get("categoryId") ?? ""),
    title: String(formData.get("title") ?? ""),
    span: String(formData.get("span") ?? "STANDARD"),
    challenge: String(formData.get("challenge") ?? ""),
    solution: String(formData.get("solution") ?? ""),
    process: String(formData.get("process") ?? ""),
    result: String(formData.get("result") ?? ""),
    gallery: linesToArray(formData.get("gallery")),
    published: formData.get("published") === "on",
  };

  try {
    if (id) await updatePortfolioProject(id, input);
    else await createPortfolioProject(input);
  } catch (err) {
    if (err instanceof ZodError) return { status: "error", message: err.issues[0]?.message ?? "Invalid input" };
    throw err;
  }

  revalidatePath("/[lang]/admin/portfolio", "page");
  return { status: "success" };
}

export async function deletePortfolioAction(id: string) {
  await requireAdmin();
  await deletePortfolioProject(id);
  revalidatePath("/[lang]/admin/portfolio", "page");
}
