import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { NotificationChannel, NotificationEvent, NotificationPayload } from "@/lib/notifications/types";

/**
 * The one channel with a real, DB-backed implementation today — writes to
 * `Notification`, read by whatever in-app notification UI a customer- or
 * admin-facing dashboard eventually adds. `EMAIL`/`WHATSAPP` are
 * documented stubs (see the sibling files) until those integrations
 * exist; this one needs no external service, so there is no reason to
 * leave it unbuilt.
 */
async function recipientsFor<E extends NotificationEvent>(
  event: E,
  payload: NotificationPayload[E],
  db: PrismaClient,
): Promise<{ userId: string; title: string; body: string }[]> {
  switch (event) {
    case "ORDER_CREATED": {
      const p = payload as NotificationPayload["ORDER_CREATED"];
      return [{ userId: p.userId, title: "تم استلام طلبك", body: `رقم الطلب: ${p.orderId}` }];
    }
    case "ORDER_UPDATED": {
      const p = payload as NotificationPayload["ORDER_UPDATED"];
      return [{ userId: p.userId, title: "تحديث على طلبك", body: `الحالة الجديدة: ${p.status}` }];
    }
    case "PAYMENT_RECEIVED": {
      const p = payload as NotificationPayload["PAYMENT_RECEIVED"];
      const order = await db.order.findUnique({ where: { id: p.orderId }, select: { userId: true } });
      if (!order) return [];
      return [{ userId: order.userId, title: "تم استلام الدفعة", body: `رقم الطلب: ${p.orderId}` }];
    }
    case "PROJECT_REQUEST": {
      const p = payload as NotificationPayload["PROJECT_REQUEST"];
      const admins = await db.user.findMany({ where: { role: "ADMIN" }, select: { id: true } });
      return admins.map((admin) => ({
        userId: admin.id,
        title: "طلب مشروع جديد",
        body: `رقم الطلب: ${p.requestId}`,
      }));
    }
    case "ADMIN_RESPONSE": {
      const p = payload as NotificationPayload["ADMIN_RESPONSE"];
      return [{ userId: p.userId, title: p.title, body: p.body }];
    }
  }
}

export const inAppChannel: NotificationChannel = {
  id: "IN_APP",

  async send(event, payload, db = prisma) {
    const recipients = await recipientsFor(event, payload, db);
    if (recipients.length === 0) return;

    await db.notification.createMany({
      data: recipients.map((r) => ({ userId: r.userId, type: event, title: r.title, body: r.body })),
    });
  },
};
