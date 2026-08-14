import { PaymentProviderUnavailableError, type PaymentProvider } from "@/lib/payments/types";

/**
 * Documented adapter for a Mauritanian/regional mobile-money or local
 * payment gateway — no agreement with one exists yet (same status as
 * `card.ts`, roadmap Phase 13). Kept as its own provider id rather than
 * merged into `card` because the eventual integration (likely a mobile
 * money API, not a card network) will have a genuinely different
 * `initiate`/`handleCallback` shape once it exists.
 */
export const localProvider: PaymentProvider = {
  id: "LOCAL",

  async initiate() {
    throw new PaymentProviderUnavailableError("LOCAL");
  },
};
