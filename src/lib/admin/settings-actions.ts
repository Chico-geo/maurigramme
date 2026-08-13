"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/authz";
import { setSetting } from "@/lib/services/settings-catalog";

export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();
  await setSetting("maintenance_mode", formData.get("maintenanceMode") === "on");
  revalidatePath("/[lang]/admin/settings", "page");
}
