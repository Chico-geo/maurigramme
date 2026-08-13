"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/authz";
import { updateMessageStatus } from "@/lib/services/message-catalog";

export async function updateMessageStatusAction(messageId: string, formData: FormData) {
  await requireAdmin();
  await updateMessageStatus(messageId, { status: formData.get("status") });
  revalidatePath("/[lang]/admin/messages/[id]", "page");
  revalidatePath("/[lang]/admin/messages", "page");
}
