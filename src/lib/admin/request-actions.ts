"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/authz";
import { updateRequestStatus, updateRequestNotes } from "@/lib/services/request-catalog";

async function setStatus(requestId: string, status: string) {
  await requireAdmin();
  await updateRequestStatus(requestId, { status });
  revalidatePath("/[lang]/admin/requests/[id]", "page");
  revalidatePath("/[lang]/admin/requests", "page");
}

/** "Accept" is a shortcut to CONTACTED — the admin has picked this lead up. */
export async function acceptRequestAction(requestId: string) {
  await setStatus(requestId, "CONTACTED");
}

/** "Reject" is a shortcut to CLOSED — there is no separate rejected state. */
export async function rejectRequestAction(requestId: string) {
  await setStatus(requestId, "CLOSED");
}

export async function updateRequestStatusAction(requestId: string, formData: FormData) {
  await requireAdmin();
  await updateRequestStatus(requestId, { status: formData.get("status") });
  revalidatePath("/[lang]/admin/requests/[id]", "page");
  revalidatePath("/[lang]/admin/requests", "page");
}

export async function updateRequestNotesAction(requestId: string, formData: FormData) {
  await requireAdmin();
  await updateRequestNotes(requestId, { notes: formData.get("notes") });
  revalidatePath("/[lang]/admin/requests/[id]", "page");
}
