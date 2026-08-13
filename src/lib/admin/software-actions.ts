"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireAdmin } from "@/lib/authz";
import {
  createSoftwareProduct,
  updateSoftwareProduct,
  deleteSoftwareProduct,
} from "@/lib/services/software-catalog";

export type SoftwareFormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function upsertSoftwareAction(
  id: string | null,
  _prev: SoftwareFormState,
  formData: FormData,
): Promise<SoftwareFormState> {
  await requireAdmin();

  const input = {
    slug: String(formData.get("slug") ?? ""),
    categoryId: String(formData.get("categoryId") ?? ""),
    name: String(formData.get("name") ?? ""),
    logo: String(formData.get("logo") ?? "/software/placeholder.svg"),
    version: String(formData.get("version") ?? ""),
    licenseType: String(formData.get("licenseType") ?? "PERPETUAL"),
    duration: String(formData.get("duration") ?? "YEAR"),
    price: String(formData.get("price") ?? "0"),
    availability: String(formData.get("availability") ?? "UNAVAILABLE"),
    overview: String(formData.get("overview") ?? ""),
    features: linesToArray(formData.get("features")),
    requirements: linesToArray(formData.get("requirements")),
    screenshots: linesToArray(formData.get("screenshots")),
    published: formData.get("published") === "on",
  };

  try {
    if (id) await updateSoftwareProduct(id, input);
    else await createSoftwareProduct(input);
  } catch (err) {
    if (err instanceof ZodError) return { status: "error", message: err.issues[0]?.message ?? "Invalid input" };
    throw err;
  }

  revalidatePath("/[lang]/admin/software", "page");
  return { status: "success" };
}

export async function deleteSoftwareAction(id: string) {
  await requireAdmin();
  await deleteSoftwareProduct(id);
  revalidatePath("/[lang]/admin/software", "page");
}
