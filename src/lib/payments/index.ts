import type { PaymentProvider, PaymentProviderId } from "@/lib/payments/types";
import { bankTransferProvider } from "@/lib/payments/providers/bank-transfer";
import { manualProvider } from "@/lib/payments/providers/manual";
import { cardProvider } from "@/lib/payments/providers/card";
import { localProvider } from "@/lib/payments/providers/local";
import { mockProvider } from "@/lib/payments/providers/mock";

export type { PaymentProvider, PaymentProviderId } from "@/lib/payments/types";
export {
  PaymentProviderUnavailableError,
  type PaymentStatus,
  type PaymentIntent,
  type PaymentInitiationResult,
  type PaymentCallbackPayload,
  type PaymentCallbackResult,
} from "@/lib/payments/types";

const providers: Record<PaymentProviderId, PaymentProvider> = {
  BANK_TRANSFER: bankTransferProvider,
  MANUAL: manualProvider,
  CARD: cardProvider,
  LOCAL: localProvider,
  MOCK: mockProvider,
};

/**
 * The one place a `PaymentProviderId` (a stored, serializable value) turns
 * into a live `PaymentProvider` implementation — callers never import a
 * provider module directly.
 */
export function getPaymentProvider(id: PaymentProviderId): PaymentProvider {
  return providers[id];
}
