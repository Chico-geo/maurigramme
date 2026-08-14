import type { PrismaClient } from "@prisma/client";
import { inAppChannel } from "@/lib/notifications/channels/in-app";
import { emailChannel } from "@/lib/notifications/channels/email";
import { whatsappChannel } from "@/lib/notifications/channels/whatsapp";
import type { NotificationChannel, NotificationEvent, NotificationPayload } from "@/lib/notifications/types";

export type { NotificationEvent, NotificationPayload } from "@/lib/notifications/types";

const channels: NotificationChannel[] = [inAppChannel, emailChannel, whatsappChannel];

/**
 * Fires a `NotificationEvent` at every configured channel. One channel
 * failing (a DB hiccup on `IN_APP`, say) is logged and does not stop the
 * others — a notification is best-effort by nature, never a reason to
 * fail the mutation that triggered it (an order status update must
 * succeed even if writing its notification row does not).
 */
export async function notify<E extends NotificationEvent>(
  event: E,
  payload: NotificationPayload[E],
  db?: PrismaClient,
): Promise<void> {
  await Promise.all(
    channels.map(async (channel) => {
      try {
        await channel.send(event, payload, db);
      } catch (err) {
        console.error(`[notifications] ${channel.id} failed for "${event}":`, err);
      }
    }),
  );
}
