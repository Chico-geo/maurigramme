import type { PrismaClient } from "@prisma/client";

/**
 * Every place in the app that needs to tell someone something routes
 * through one of these events instead of writing to a `Notification` row
 * or composing an email directly — the event is the stable contract,
 * channels are free to change independently of callers.
 */
export type NotificationEvent =
  | "ORDER_CREATED"
  | "ORDER_UPDATED"
  | "PROJECT_REQUEST"
  | "PAYMENT_RECEIVED"
  | "ADMIN_RESPONSE";

export type NotificationPayload = {
  ORDER_CREATED: { orderId: string; userId: string };
  ORDER_UPDATED: { orderId: string; userId: string; status: string };
  PROJECT_REQUEST: { requestId: string };
  PAYMENT_RECEIVED: { paymentId: string; orderId: string };
  ADMIN_RESPONSE: { userId: string; title: string; body: string };
};

export type NotificationChannelId = "IN_APP" | "EMAIL" | "WHATSAPP";

/**
 * A channel turns one event into whatever delivery it's responsible for.
 * `send` never throws for a channel that simply has nothing configured —
 * see `email.ts`/`whatsapp.ts` — so one missing integration never blocks
 * the others or the caller that triggered the event.
 */
export interface NotificationChannel {
  readonly id: NotificationChannelId;
  /** `db` follows the same DI convention as the service layer (ADR-028) — production never passes it, tests do. */
  send<E extends NotificationEvent>(
    event: E,
    payload: NotificationPayload[E],
    db?: PrismaClient,
  ): Promise<void>;
}
