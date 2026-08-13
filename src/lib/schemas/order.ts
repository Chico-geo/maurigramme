import { z } from "zod";

export const orderStatuses = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "REVIEW",
  "COMPLETED",
  "CANCELLED",
] as const;

export const updateOrderStatusSchema = z.object({
  status: z.enum(orderStatuses),
});

export const updateOrderNotesSchema = z.object({
  notes: z.string().trim().max(2000),
});
