import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { PaymentProviderUnavailableError } from "@/lib/payments/types";
import type {
  PaymentProvider,
  PaymentCallbackPayload,
  PaymentCallbackResult,
  PaymentStatus,
} from "@/lib/payments/types";

/**
 * Sandbox provider for development and tests only (never selectable in
 * production — see `PaymentProvider.MOCK` in `prisma/schema.prisma`).
 * Stands in for a real hosted processor: `initiate` hands back a
 * placeholder checkout URL and a signed reference, `handleCallback`
 * verifies a signed callback the same way a real processor's webhook
 * signature would be verified — nothing here trusts the caller's claimed
 * `status` without checking the token first.
 *
 * There is no `CANCELLED` status in `PaymentStatus` (schema mirrors what
 * the payment brief specifies: PENDING/PROCESSING/PAID/FAILED/REFUNDED),
 * so a payer-cancelled checkout is reported as `FAILED` — same terminal
 * state as any other non-payment outcome, distinguished only by the
 * admin-visible reference if needed.
 */
const secret = process.env.PAYMENT_MOCK_SECRET || "dev-only-mock-payment-secret";

function sign(reference: string, status: PaymentStatus): string {
  return createHmac("sha256", secret).update(`${reference}:${status}`).digest("hex");
}

/** Exposed for tests that need to simulate a provider calling back without going through `initiate` first. */
export function signMockCallback(reference: string, status: PaymentStatus): string {
  return sign(reference, status);
}

/** Byte-length-safe constant-time compare — `timingSafeEqual` throws on mismatched lengths rather than treating that as "not equal". */
function tokensMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export const mockProvider: PaymentProvider = {
  id: "MOCK",

  async initiate({ orderId }) {
    // The doc comment above and the schema both say "never selectable in
    // production" — this is the one place that's actually enforced, not
    // just documented. A misconfigured admin action or a future checkout
    // flow can request `MOCK` by mistake; this ensures it can never
    // actually create a payment that looks real.
    if (process.env.NODE_ENV === "production") {
      throw new PaymentProviderUnavailableError("MOCK");
    }

    const reference = `mock_${orderId}_${randomUUID()}`;
    return {
      status: "PROCESSING",
      reference,
      // Non-resolving placeholder — this provider has no real hosted checkout.
      redirectUrl: `https://mock-payments.example/checkout/${reference}`,
    };
  },

  async handleCallback(payload: PaymentCallbackPayload): Promise<PaymentCallbackResult> {
    // Defence in depth. `initiate` already refuses to create a MOCK payment in
    // production, so no MOCK reference should exist there to call back
    // against — but the signing secret has a public fallback, so if one ever
    // did exist (a row restored from staging, a seeded database), settling it
    // would only require reading this file. Refusing here as well means the
    // sandbox provider cannot move money-shaped state in production by any
    // path, not just the one we thought of.
    if (process.env.NODE_ENV === "production") {
      return { ok: false, reason: "invalid_token" };
    }

    const expected = sign(payload.reference, payload.status);
    if (!tokensMatch(payload.token, expected)) {
      return { ok: false, reason: "invalid_token" };
    }
    return { ok: true, reference: payload.reference, status: payload.status };
  },
};
