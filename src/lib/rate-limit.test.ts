import { describe, expect, it } from "vitest";
import { checkRateLimit, isRateLimited } from "@/lib/rate-limit";

describe("checkRateLimit", () => {
  it("allows requests up to the limit, then blocks", () => {
    const key = `test-${crypto.randomUUID()}`;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit(key, 3, 60_000)).toBe(true);
    }
    expect(checkRateLimit(key, 3, 60_000)).toBe(false);
  });

  it("tracks separate keys independently", () => {
    const a = `test-a-${crypto.randomUUID()}`;
    const b = `test-b-${crypto.randomUUID()}`;
    expect(checkRateLimit(a, 1, 60_000)).toBe(true);
    expect(checkRateLimit(a, 1, 60_000)).toBe(false);
    expect(checkRateLimit(b, 1, 60_000)).toBe(true);
  });

  it("resets once the window elapses", async () => {
    const key = `test-window-${crypto.randomUUID()}`;
    expect(checkRateLimit(key, 1, 10)).toBe(true);
    expect(checkRateLimit(key, 1, 10)).toBe(false);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(checkRateLimit(key, 1, 10)).toBe(true);
  });
});

describe("isRateLimited", () => {
  it("reports false for a key that has never been touched", () => {
    const key = `test-peek-unseen-${crypto.randomUUID()}`;
    expect(isRateLimited(key, 3)).toBe(false);
  });

  it("does not itself consume an attempt", () => {
    const key = `test-peek-noconsume-${crypto.randomUUID()}`;
    checkRateLimit(key, 2, 60_000); // count: 1 of 2 — not yet exhausted
    // Peeking repeatedly must not push the bucket past its limit on its own.
    expect(isRateLimited(key, 2)).toBe(false);
    expect(isRateLimited(key, 2)).toBe(false);
    expect(checkRateLimit(key, 2, 60_000)).toBe(true); // count: 2 of 2 — the real 2nd attempt still goes through
  });

  it("reports true once the same key has been exhausted via checkRateLimit", () => {
    const key = `test-peek-exhausted-${crypto.randomUUID()}`;
    checkRateLimit(key, 2, 60_000);
    checkRateLimit(key, 2, 60_000);
    expect(isRateLimited(key, 2)).toBe(true);
  });

  it("reports false again once the window elapses", async () => {
    const key = `test-peek-window-${crypto.randomUUID()}`;
    checkRateLimit(key, 1, 10);
    expect(isRateLimited(key, 1)).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(isRateLimited(key, 1)).toBe(false);
  });
});
