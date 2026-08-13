"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { requireAdmin } from "@/lib/authz";
import {
  createService,
  updateService,
  deleteService,
  updatePackagePrice,
} from "@/lib/services/service-catalog";

export type ServiceFormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Every admin mutation independently calls `requireAdmin()` — a Server
 * Action is its own callable endpoint regardless of which page rendered the
 * trigger, so the admin layout's gate does not cover it. This is the actual
 * enforcement point, not the disabled-looking button in the UI.
 */
export async function upsertServiceAction(
  originalSlug: string | null,
  _prev: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await requireAdmin();

  const input = {
    slug: String(formData.get("slug") ?? ""),
    icon: String(formData.get("icon") ?? ""),
    title: String(formData.get("title") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    deliverables: linesToArray(formData.get("deliverables")),
    published: formData.get("published") === "on",
  };

  try {
    if (originalSlug) {
      await updateService(originalSlug, input);
    } else {
      await createService(input);
    }
  } catch (err) {
    if (err instanceof ZodError) {
      return { status: "error", message: err.issues[0]?.message ?? "Invalid input" };
    }
    throw err;
  }

  revalidatePath("/[lang]/admin/services", "page");
  return { status: "success" };
}

export async function deleteServiceAction(slug: string) {
  await requireAdmin();
  await deleteService(slug);
  revalidatePath("/[lang]/admin/services", "page");
}

export async function updatePackagePriceAction(packageId: string, formData: FormData) {
  await requireAdmin();
  const raw = formData.get("startingPrice");
  const value = raw === null || raw === "" ? null : Number(raw);
  await updatePackagePrice(packageId, value !== null && Number.isFinite(value) ? value : null);
  revalidatePath("/[lang]/admin/services", "page");
}
