import { beforeAll, afterAll, describe, expect, it } from "vitest";
import type { PrismaClient } from "@prisma/client";
import {
  createTestDb,
  applyMigrations,
  dropTestSchema,
  hasTestDatabase,
} from "@/lib/test/db";
import { notify } from "@/lib/notifications";

// Built in beforeAll, not at module scope: without TEST_DATABASE_URL,
// createTestDb throws, and a throw during import fails the file rather than
// skipping it. These hooks are module-scoped and run even when the suite is
// skipped, hence the guard inside each.
let db: PrismaClient;
let schema: string;

beforeAll(async () => {
  if (!hasTestDatabase) return;
  const t = createTestDb();
  db = t.prisma;
  schema = t.schema;
  await applyMigrations(db, t.migrationsDir, t.migrationFolders, schema);
});

afterAll(async () => {
  if (!hasTestDatabase) return;
  await dropTestSchema(db, schema);
  await db.$disconnect();
});

describe.skipIf(!hasTestDatabase)("notifications", () => {
  it("writes an in-app notification for the order's owner on ORDER_UPDATED", async () => {
    const user = await db.user.create({
      data: { name: "Ø¹Ù…ÙŠÙ„", email: "customer@example.com", passwordHash: "x" },
    });

    await notify("ORDER_UPDATED", { orderId: "ord-1", userId: user.id, status: "CONFIRMED" }, db);

    const notifications = await db.notification.findMany({ where: { userId: user.id } });
    expect(notifications).toHaveLength(1);
    expect(notifications[0].type).toBe("ORDER_UPDATED");
  });

  it("notifies every admin, not the requester, on PROJECT_REQUEST", async () => {
    const admin = await db.user.create({
      data: { name: "Ù…Ø¯ÙŠØ±", email: "admin@example.com", passwordHash: "x", role: "ADMIN" },
    });
    const customer = await db.user.create({
      data: { name: "Ø¹Ù…ÙŠÙ„ Ø¢Ø®Ø±", email: "customer2@example.com", passwordHash: "x" },
    });

    await notify("PROJECT_REQUEST", { requestId: "req-1" }, db);

    const adminNotifications = await db.notification.findMany({ where: { userId: admin.id } });
    const customerNotifications = await db.notification.findMany({ where: { userId: customer.id } });
    expect(adminNotifications.length).toBeGreaterThan(0);
    expect(customerNotifications).toHaveLength(0);
  });

  it("resolves the order owner from the order id on PAYMENT_RECEIVED", async () => {
    const user = await db.user.create({
      data: { name: "Ø¹Ù…ÙŠÙ„", email: "payer@example.com", passwordHash: "x" },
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
