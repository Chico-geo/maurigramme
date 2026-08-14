"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/authz";
import { updateOrderStatus, updateOrderNotes } from "@/lib/services/order-catalog";
import { notify } from "@/lib/notifications";

export async function updateOrderStatusAction(orderId: string, formData: FormData) {
  await requireAdmin();
  const order = await updateOrderStatus(orderId, { status: formData.get("status") });
  await notify("ORDER_UPDATED", { orderId: order.id, userId: order.userId, status: order.status });
  revalidatePath("/[lang]/admin/orders/[id]", "page");
  revalidatePath("/[lang]/admin/orders", "page");
}

export async function updateOrderNotesAction(orderId: string, formData: FormData) {
  await requireAdmin();
  await updateOrderNotes(orderId, { notes: formData.get("notes") });
  revalidatePath("/[lang]/admin/orders/[id]", "page");
}
