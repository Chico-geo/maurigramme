import type { NextRequest } from "next/server";
import { withErrorHandling, apiSuccess } from "@/lib/api-response";
import { applyPaymentCallback } from "@/lib/services/payment-catalog";
import { notify } from "@/lib/notifications";
import { checkRateLimit } from "@/lib/rate-limit";

/**
 * Deliberately generous. This is the only unauthenticated, database-writing
 * endpoint in the app, so it should not be an unmetered way to make the
 * server do work — but a payment provider legitimately retries a callback it
 * believes failed, and throttling a real settlement is far worse than
 * absorbing some noise. The ceiling is set to catch a flood, not to police
 * ordinary retries.
 *
 * Signature verification (`applyPaymentCallback` → `provider.handleCallback`)
 * is what actually makes a callback trustworthy; this only bounds the cost of
 * callbacks that will fail that check.
 */
const MAX_CALLBACKS = 60;
const WINDOW_MS = 60_000;

/**
 * Where a payment provider's callback/webhook lands — today only the
 * `MOCK` sandbox provider calls this (see `src/lib/payments/providers/mock.ts`
 * and its tests), standing in for a real processor's webhook once one
 * exists. Every scenario the payment brief asks to test maps to one of
 * these responses:
 *
 * - success / failure / payer-cancelled → 200, payment settled
 *   (cancellation has no dedicated status — see `mock.ts`)
 * - duplicate delivery of an already-settled callback → 200, ignored
 *   (never re-applies, never re-notifies)
 * - unknown reference → 404
 * - malformed body → 400 (`ZodError`, mapped by `withErrorHandling`)
 * - well-formed but unverifiable (bad signature/token) → 400
 */
export async function POST(request: NextRequest) {
  return withErrorHandling(async () => {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(`payment-callback:ip:${ip}`, MAX_CALLBACKS, WINDOW_MS)) {
      return apiSuccess({ error: "rate limited" }, 429);
    }

    const body = await request.json();
    const outcome = await applyPaymentCallback(body);

    switch (outcome.kind) {
      case "not_found":
        return apiSuccess({ error: "unknown reference" }, 404);
      case "invalid":
        return apiSuccess({ error: "invalid callback" }, 400);
      case "duplicate":
        return apiSuccess({ status: outcome.payment.status, duplicate: true });
      case "applied":
        if (outcome.payment.status === "PAID") {
          await notify("PAYMENT_RECEIVED", { paymentId: outcome.payment.id, orderId: outcome.payment.orderId });
        }
        return apiSuccess({ status: outcome.payment.status });
    }
  });
}
