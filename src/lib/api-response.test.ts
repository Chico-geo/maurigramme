import { describe, expect, it } from "vitest";
import { z } from "zod";
import { withErrorHandling, apiSuccess } from "@/lib/api-response";
import { UnauthorizedError, ForbiddenError, NotFoundError } from "@/lib/errors";

async function statusOf(response: Response) {
  return response.status;
}

describe("withErrorHandling", () => {
  it("passes through a successful response unchanged", async () => {
    const res = await withErrorHandling(async () => apiSuccess({ ok: true }));
    expect(await statusOf(res)).toBe(200);
    expect(await res.json()).toEqual({ data: { ok: true } });
  });

  it("maps a ZodError to 400", async () => {
    const res = await withErrorHandling(async () => {
      z.string().parse(123);
      return apiSuccess(null);
    });
    expect(await statusOf(res)).toBe(400);
  });

  it("maps UnauthorizedError to 401", async () => {
    const res = await withErrorHandling(async () => {
      throw new UnauthorizedError();
    });
    expect(await statusOf(res)).toBe(401);
  });

  it("maps ForbiddenError to 403", async () => {
    const res = await withErrorHandling(async () => {
      throw new ForbiddenError();
    });
    expect(await statusOf(res)).toBe(403);
  });

  it("maps NotFoundError to 404", async () => {
    const res = await withErrorHandling(async () => {
      throw new NotFoundError("Service not found");
    });
    expect(await statusOf(res)).toBe(404);
    expect((await res.json()).error.message).toBe("Service not found");
  });

  it("maps an unknown error to 500 without leaking its message", async () => {
    const res = await withErrorHandling(async () => {
      throw new Error("a secret internal detail");
    });
    expect(await statusOf(res)).toBe(500);
    expect((await res.json()).error.message).toBe("Internal server error");
  });
});
