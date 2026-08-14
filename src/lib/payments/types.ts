/**
 * Payments are behind an interface from day one (docs/architecture.md,
 * ADR-027) — nothing that calls this cares whether a payment is settled by
 * a hosted checkout, a bank transfer an admin reconciles by hand, or a
 * sandbox provider in development. Only the provider implementation
 * changes, never the caller.
 *
 * Statuses mirror `PaymentStatus` in `prisma/schema.prisma` — kept as a
 * plain string union here (not imported from `@prisma/client`) so this
 * module stays usable from code that has no database access, e.g. a unit
 * test for a provider's callback verification.
 */
export type PaymentStatus = "PENDING" | "PROCESSING" | "PAID" | "FAILED" | "REFUNDED";

export type PaymentProviderId = "BANK_TRANSFER" | "MANUAL" | "CARD" | "LOCAL" | "MOCK";

export type PaymentIntent = {
  orderId: string;
  /** Smallest currency unit — matches `Payment.amount`, never a float. */
  amount: number;
  currency: string;
};

export type PaymentInitiationResult = {
  /** `PENDING` for providers an admin confirms by hand; `PROCESSING` once a hosted flow has started. Never `PAID` here — only a verified callback or an admin action settles a payment. */
  status: Extract<PaymentStatus, "PENDING" | "PROCESSING">;
  /** The provider's own handle for this attempt — stored on `Payment.reference`. */
  reference: string;
  /** Where to send the payer for a hosted flow; `null` when there is nothing to redirect to (bank transfer, manual). */
  redirectUrl: string | null;
  /** Rendered to the customer — bank details, "we'll contact you", etc. */
  instructions?: string;
};

export type PaymentCallbackPayload = {
  reference: string;
  status: PaymentStatus;
  /** Provider-issued verification token/signature. Never trust `status` above until this checks out. */
  token: string;
};

export type PaymentCallbackResult =
  | { ok: true; reference: string; status: PaymentStatus }
  | { ok: false; reason: "invalid_token" | "unknown_reference" };

/**
 * Thrown by a provider that has no processor configured yet (`CARD`,
 * `LOCAL` today — see ADR and roadmap Phase 13). Never caught and turned
 * into a fake success; the caller must surface it as a real failure.
 */
export class PaymentProviderUnavailableError extends Error {
  constructor(provider: PaymentProviderId) {
    super(`Payment provider "${provider}" is not configured yet.`);
    this.name = "PaymentProviderUnavailableError";
  }
}

export interface PaymentProvider {
  readonly id: PaymentProviderId;
  /** Starts a payment attempt. Never returns `PAID` — settlement is always a separate, verified step. */
  initiate(intent: PaymentIntent): Promise<PaymentInitiationResult>;
  /**
   * Verifies and interprets an incoming provider callback. Only providers
   * with a real callback flow (today: `MOCK`, standing in for a future
   * hosted card/local processor) implement this.
   */
  handleCallback?(payload: PaymentCallbackPayload): Promise<PaymentCallbackResult>;
}
