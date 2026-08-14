import { afterEach, describe, expect, it, vi } from "vitest";
import { PaymentProviderUnavailableError } from "@/lib/payments/types";
import { mockProvider, signMockCallback } from "@/lib/payments/providers/mock";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("mock payment provider", () => {
  it("refuses to initiate a payment in production (security-audit.md)", async () => {
    vi.stubEnv("NODE_ENV", "production");
    await expect(mockProvider.initiate({ orderId: "order-1", amount: 1000, currency: "MRU" })).rejects.toThrow(
      PaymentProviderUnavailableError,
    );
  });

  it("rejects a callback whose token has a different length than expected", async () => {
    const result = await mockProvider.handleCallback!({
      reference: "mock_order-1_abc",
      status: "PAID",
      token: "short",
    });
    expect(result.ok).toBe(false);
  });

  it("accepts a correctly signed callback", async () => {
    const reference = "mock_order-1_abc";
    const token = signMockCallback(reference, "PAID");
    const result = await mockProvider.handleCallback!({ reference, status: "PAID", token });
    expect(result.ok).toBe(true);
  });
});
