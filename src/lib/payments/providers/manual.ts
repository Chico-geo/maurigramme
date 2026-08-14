import type { PaymentProvider } from "@/lib/payments/types";

/**
 * Catch-all for any payment settled outside the app entirely — cash,
 * mobile money, anything an admin verifies by hand and confirms through
 * the same order/payment status flow every other provider uses. Identical
 * shape to `bank-transfer`, kept as a separate provider id rather than
 * folded into it so the admin UI and audit trail can tell them apart.
 */
export const manualProvider: PaymentProvider = {
  id: "MANUAL",

  async initiate({ orderId }) {
    return {
      status: "PENDING",
      reference: `manual_${orderId}`,
      redirectUrl: null,
      instructions: "سيتم التواصل معكم لتأكيد تفاصيل الدفع.",
    };
  },
};
