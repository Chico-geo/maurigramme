import type { PaymentProvider } from "@/lib/payments/types";

/**
 * No hosted flow — the customer wires funds outside the app, and an admin
 * marks the payment `PAID` from the order once it clears (see
 * `src/lib/admin/payment-actions.ts`). This is why `initiate` never
 * returns anything but `PENDING` and has no `handleCallback`: nothing ever
 * calls back automatically.
 *
 * Real account details have not been supplied by the client (same rule as
 * ADR-009/023: no fabricated data), so the instructions route the customer
 * to WhatsApp rather than inventing an IBAN.
 */
export const bankTransferProvider: PaymentProvider = {
  id: "BANK_TRANSFER",

  async initiate({ orderId }) {
    return {
      status: "PENDING",
      reference: `bank_${orderId}`,
      redirectUrl: null,
      instructions:
        "سيتم التواصل معكم عبر واتساب لتزويدكم بتفاصيل الحساب البنكي لإتمام التحويل.",
    };
  },
};
