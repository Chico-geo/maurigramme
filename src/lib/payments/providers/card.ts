import { PaymentProviderUnavailableError, type PaymentProvider } from "@/lib/payments/types";

/**
 * Documented adapter, not a live integration (roadmap Phase 13) — no card
 * processor (Stripe, a local acquirer, etc.) has been contracted yet. The
 * shape is real so wiring one in later is "implement this file", not a
 * design change: a real implementation calls the processor's hosted
 * checkout/payment-intent API in `initiate`, and verifies the processor's
 * webhook signature in `handleCallback` before ever trusting its payload.
 *
 * Throws rather than faking a redirect or a success — never fabricate a
 * paid status for a provider that cannot actually take payment.
 */
export const cardProvider: PaymentProvider = {
  id: "CARD",

  async initiate() {
    throw new PaymentProviderUnavailableError("CARD");
  },
};
