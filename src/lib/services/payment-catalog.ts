import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { getPaymentProvider } from "@/lib/payments";
import type { PaymentCallbackPayload } from "@/lib/payments/types";
import {
  initiatePaymentSchema,
  adminSettlePaymentSchema,
  paymentCallbackSchema,
} from "@/lib/schemas/payment";

/** A payment already in one of these will never be moved by a later callback or admin action (see `applyPaymentCallback`/`confirmPayment`/`failPayment`). */
const terminalStatuses = ["PAID", "FAILED", "REFUNDED"] as const;

export async function listPaymentsForOrder(orderId: string, db: PrismaClient = prisma) {
  return db.payment.findMany({ where: { orderId }, orderBy: { createdAt: "desc" } });
}

export async function getPaymentById(id: string, db: PrismaClient = prisma) {
  const payment = await db.payment.findUnique({ where: { id } });
  if (!payment) throw new NotFoundError(`Payment "${id}" not found`);
  return payment;
}

/**
 * Starts a payment attempt for an order: asks the chosen provider to
 * `initiate`, then persists whatever it hands back. Never writes `PAID` —
 * a provider's `initiate` cannot return that status (see
 * `PaymentInitiationResult` in `src/lib/payments/types.ts`), so this can
 * only ever create a `PENDING` or `PROCESSING` row.
 */
export async function initiatePayment(input: unknown, db: PrismaClient = prisma) {
  const { orderId, provider: providerId } = initiatePaymentSchema.parse(input);

  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) throw new NotFoundError(`Order "${orderId}" not found`);

  const total = order.items.reduce((sum, item) => sum + item.subtotal, 0);
  const provider = getPaymentProvider(providerId);
  const result = await provider.initiate({ orderId, amount: total, currency: order.currency });

  return db.payment.create({
    data: {
      orderId,
      provider: providerId,
      status: result.status,
      amount: total,
      currency: order.currency,
      reference: result.reference,
    },
  });
}

/**
 * Admin marks a `BANK_TRANSFER`/`MANUAL` payment as settled once the funds
 * are confirmed to have actually arrived outside the app — never a
 * customer-facing action. A payment already in a terminal state is
 * returned unchanged rather than re-settled (idempotent, same reasoning
 * as `applyPaymentCallback`).
 */
export async function confirmPayment(input: unknown, db: PrismaClient = prisma) {
  const { paymentId } = adminSettlePaymentSchema.parse(input);
  const payment = await getPaymentById(paymentId, db);
  if (terminalStatuses.includes(payment.status as (typeof terminalStatuses)[number])) return payment;

  return db.payment.update({
    where: { id: paymentId },
    data: { status: "PAID", confirmedAt: new Date() },
  });
}

/** The admin-side counterpart to `confirmPayment` — funds never arrived, or a manual check failed. */
export async function failPayment(input: unknown, db: PrismaClient = prisma) {
  const { paymentId } = adminSettlePaymentSchema.parse(input);
  const payment = await getPaymentById(paymentId, db);
  if (terminalStatuses.includes(payment.status as (typeof terminalStatuses)[number])) return payment;

  return db.payment.update({ where: { id: paymentId }, data: { status: "FAILED" } });
}

export type PaymentCallbackOutcome =
  | { kind: "applied"; payment: Awaited<ReturnType<typeof getPaymentById>> }
  | { kind: "duplicate"; payment: Awaited<ReturnType<typeof getPaymentById>> }
  | { kind: "invalid" }
  | { kind: "not_found" };

/**
 * The one path an inbound provider callback (mock today, a real
 * processor's webhook later) settles a payment through. Order of checks
 * matters for the brief's test scenarios:
 *
 * 1. unknown reference → `not_found` (never guess at a payment to update)
 * 2. already terminal → `duplicate`, payment returned unchanged (a
 *    provider retrying a webhook must never double-apply it — e.g. never
 *    re-fire a "payment received" notification)
 * 3. token fails verification → `invalid`, nothing written
 * 4. otherwise → applied, status transitions to whatever the verified
 *    callback said (`PAID` or `FAILED`; a payer-cancelled checkout also
 *    arrives as `FAILED` — see `mock.ts`)
 */
export async function applyPaymentCallback(
  input: unknown,
  db: PrismaClient = prisma,
): Promise<PaymentCallbackOutcome> {
  const payload: PaymentCallbackPayload = paymentCallbackSchema.parse(input);

  const payment = await db.payment.findFirst({ where: { reference: payload.reference } });
  if (!payment) return { kind: "not_found" };

  if (terminalStatuses.includes(payment.status as (typeof terminalStatuses)[number])) {
    return { kind: "duplicate", payment };
  }

  const provider = getPaymentProvider(payment.provider);
  if (!provider.handleCallback) return { kind: "invalid" };

  const result = await provider.handleCallback(payload);
  if (!result.ok) return { kind: "invalid" };

  const updated = await db.payment.update({
    where: { id: payment.id },
    data: {
      status: result.status,
      confirmedAt: result.status === "PAID" ? new Date() : payment.confirmedAt,
    },
  });

  return { kind: "applied", payment: updated };
}
