import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { createTestDb, applyMigrations } from "@/lib/test/db";
import { notify } from "@/lib/notifications";

const { prisma: db, migrationsDir, migrationFolders } = createTestDb();

beforeAll(async () => {
  await applyMigrations(db, migrationsDir, migrationFolders);
});

afterAll(async () => {
  await db.$disconnect();
});

describe("notifications", () => {
  it("writes an in-app notification for the order's owner on ORDER_UPDATED", async () => {
    const user = await db.user.create({
      data: { name: "عميل", email: "customer@example.com", passwordHash: "x" },
    });

    await notify("ORDER_UPDATED", { orderId: "ord-1", userId: user.id, status: "CONFIRMED" }, db);

    const notifications = await db.notification.findMany({ where: { userId: user.id } });
    expect(notifications).toHaveLength(1);
    expect(notifications[0].type).toBe("ORDER_UPDATED");
  });

  it("notifies every admin, not the requester, on PROJECT_REQUEST", async () => {
    const admin = await db.user.create({
      data: { name: "مدير", email: "admin@example.com", passwordHash: "x", role: "ADMIN" },
    });
    const customer = await db.user.create({
      data: { name: "عميل آخر", email: "customer2@example.com", passwordHash: "x" },
    });

    await notify("PROJECT_REQUEST", { requestId: "req-1" }, db);

    const adminNotifications = await db.notification.findMany({ where: { userId: admin.id } });
    const customerNotifications = await db.notification.findMany({ where: { userId: customer.id } });
    expect(adminNotifications.length).toBeGreaterThan(0);
    expect(customerNotifications).toHaveLength(0);
  });

  it("resolves the order owner from the order id on PAYMENT_RECEIVED", async () => {
    const user = await db.user.create({
      data: { name: "عميل", email: "payer@example.com", passwordHash: "x" },
    });
    const order = await db.order.create({
      data: { orderNumber: "ORD-NOTIFY-1", userId: user.id },
    });

    await notify("PAYMENT_RECEIVED", { paymentId: "pay-1", orderId: order.id }, db);

    const notifications = await db.notification.findMany({ where: { userId: user.id, type: "PAYMENT_RECEIVED" } });
    expect(notifications).toHaveLength(1);
  });

  it("does not throw when the referenced order does not exist", async () => {
    await expect(
      notify("PAYMENT_RECEIVED", { paymentId: "pay-2", orderId: "does-not-exist" }, db),
    ).resolves.not.toThrow();
  });
});
