"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/authz";
import { confirmPayment, failPayment } from "@/lib/services/payment-catalog";

export async function confirmPaymentAction(paymentId: string) {
  await requireAdmin();
  await confirmPayment({ paymentId });
  revalidatePath("/[lang]/admin/orders/[id]", "page");
  revalidatePath("/[lang]/admin/orders", "page");
}

export async function failPaymentAction(paymentId: string) {
  await requireAdmin();
  await failPayment({ paymentId });
  revalidatePath("/[lang]/admin/orders/[id]", "page");
  revalidatePath("/[lang]/admin/orders", "page");
}
