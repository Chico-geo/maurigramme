import { z } from "zod";

export const paymentProviderIds = ["BANK_TRANSFER", "MANUAL", "CARD", "LOCAL", "MOCK"] as const;

export const initiatePaymentSchema = z.object({
  orderId: z.string().min(1),
  provider: z.enum(paymentProviderIds),
});

/** What an admin confirms/fails from `/admin/orders/[id]` — never a status the customer can set themselves. */
export const adminSettlePaymentSchema = z.object({
  paymentId: z.string().min(1),
});

export const paymentStatuses = ["PENDING", "PROCESSING", "PAID", "FAILED", "REFUNDED"] as const;

/** Shape of an inbound provider callback, before its token is verified. */
export const paymentCallbackSchema = z.object({
  reference: z.string().min(1),
  status: z.enum(paymentStatuses),
  token: z.string().min(1),
});
