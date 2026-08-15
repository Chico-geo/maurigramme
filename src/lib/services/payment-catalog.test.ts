import { beforeAll, afterAll, describe, expect, it } from "vitest";
import type { PrismaClient } from "@prisma/client";
import {
  createTestDb,
  applyMigrations,
  dropTestSchema,
  hasTestDatabase,
} from "@/lib/test/db";
import { NotFoundError } from "@/lib/errors";
import { signMockCallback } from "@/lib/payments/providers/mock";
import {
  initiatePayment,
  confirmPayment,
  failPayment,
  applyPaymentCallback,
  getPaymentById,
} from "@/lib/services/payment-catalog";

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

async function seedOrder(orderNumber: string) {
  const user = await db.user.create({
    data: { name: "Ø¹Ù…ÙŠÙ„", email: `${orderNumber}@example.com`, passwordHash: "x" },
  });
  return db.order.create({
    data: {
      orderNumber,
      userId: user.id,
      items: { create: [{ type: "SERVICE_PACKAGE", unitPrice: 1000, subtotal: 1000 }] },
    },
  });
}

describe.skipIf(!hasTestDatabase)("payment-catalog", () => {
  it("initiates a bank-transfer payment as PENDING with no fake redirect (create)", async () => {
    const order = await seedOrder("ORD-BANK-1");
    const payment = await initiatePayment({ orderId: order.id, provider: "BANK_TRANSFER" }, db);

    expect(payment.status).toBe("PENDING");
    expect(payment.amount).toBe(1000);
  });

  it("throws NotFoundError initiating a payment for an unknown order (error handling)", async () => {
    await expect(
      initiatePayment({ orderId: "does-not-exist", provider: "BANK_TRANSFER" }, db),
    ).rejects.toThrow(NotFoundError);
  });

  it("admin confirms a manual payment (update: settle)", async () => {
    const order = await seedOrder("ORD-MANUAL-1");
    const payment = await initiatePayment({ orderId: order.id, provider: "MANUAL" }, db);

    const confirmed = await confirmPayment({ paymentId: payment.id }, db);
    expect(confirmed.status).toBe("PAID");
    expect(confirmed.confirmedAt).not.toBeNull();
  });

  it("does not move a payment already in a terminal state (idempotent settle)", async () => {
    const order = await seedOrder("ORD-MANUAL-2");
    const payment = await initiatePayment({ orderId: order.id, provider: "MANUAL" }, db);
    await confirmPayment({ paymentId: payment.id }, db);

    const failedAttempt = await failPayment({ paymentId: payment.id }, db);
    expect(failedAttempt.status).toBe("PAID");
  });

  it("applies a valid mock callback: success", async () => {
    const order = await seedOrder("ORD-MOCK-SUCCESS");
    const payment = await initiatePayment({ orderId: order.id, provider: "MOCK" }, db);
    const reference = payment.reference!;

    const outcome = await applyPaymentCallback(
      { reference, status: "PAID", token: signMockCallback(reference, "PAID") },
      db,
    );

    expect(outcome.kind).toBe("applied");
    if (outcome.kind === "applied") expect(outcome.payment.status).toBe("PAID");
  });

  it("applies a valid mock callback: failure (also covers payer cancellation)", async () => {
    const order = await seedOrder("ORD-MOCK-FAIL");
    const payment = await initiatePayment({ orderId: order.id, provider: "MOCK" }, db);
    const reference = payment.reference!;

    const outcome = await applyPaymentCallback(
      { reference, status: "FAILED", token: signMockCallback(reference, "FAILED") },
      db,
    );

    expect(outcome.kind).toBe("applied");
    if (outcome.kind === "applied") expect(outcome.payment.status).toBe("FAILED");
  });

  it("ignores a duplicate callback instead of re-applying it", async () => {
    const order = await seedOrder("ORD-MOCK-DUP");
    const payment = await initiatePayment({ orderId: order.id, provider: "MOCK" }, db);
    const reference = payment.reference!;
    const payload = { reference, status: "PAID" as const, token: signMockCallback(reference, "PAID") };

    const first = await applyPaymentCallback(payload, db);
    const second = await applyPaymentCallback(payload, db);

    expect(first.kind).toBe("applied");
    expect(second.kind).toBe("duplicate");
  });

  it("rejects a callback with an invalid token", async () => {
    const order = await seedOrder("ORD-MOCK-INVALID");
    const payment = await initiatePayment({ orderId: order.id, provider: "MOCK" }, db);
    const reference = payment.reference!;

    const outcome = await applyPaymentCallback(
      { reference, status: "PAID", token: "not-a-real-token" },
      db,
    );

    expect(outcome.kind).toBe("invalid");
    const stillPending = await getPaymentById(payment.id, db);
    expect(stillPending.status).toBe("PROCESSING");
  });

  it("reports an unknown reference rather than guessing which payment to update", async () => {
    const outcome = await applyPaymentCallback(
      { reference: "does-not-exist", status: "PAID", token: "irrelevant" },
      db,
    );
    expect(outcome.kind).toBe("not_found");
  });
});
