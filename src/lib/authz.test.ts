import { describe, expect, it, vi, beforeEach } from "vitest";

const mockAuth = vi.fn();
vi.mock("@/auth", () => ({ auth: mockAuth }));

const { requireUser, requireRole, requireAdmin } = await import("@/lib/authz");
const { UnauthorizedError, ForbiddenError } = await import("@/lib/errors");

beforeEach(() => {
  mockAuth.mockReset();
});

describe("authz", () => {
  it("requireUser throws UnauthorizedError when there is no session", async () => {
    mockAuth.mockResolvedValue(null);
    await expect(requireUser()).rejects.toThrow(UnauthorizedError);
  });

  it("requireUser returns the session user when authenticated", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1", role: "CUSTOMER" } });
    const user = await requireUser();
    expect(user.id).toBe("u1");
  });

  it("requireRole throws ForbiddenError when the role doesn't match", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1", role: "CUSTOMER" } });
    await expect(requireRole("ADMIN")).rejects.toThrow(ForbiddenError);
  });

  it("requireRole passes when the role matches", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1", role: "ADMIN" } });
    const user = await requireRole("ADMIN", "CUSTOMER");
    expect(user.role).toBe("ADMIN");
  });

  it("requireAdmin rejects a non-admin session (never trusts a client-side role claim)", async () => {
    mockAuth.mockResolvedValue({ user: { id: "u1", role: "PROVIDER" } });
    await expect(requireAdmin()).rejects.toThrow(ForbiddenError);
  });

  it("requireRole throws UnauthorizedError, not ForbiddenError, when unauthenticated", async () => {
    mockAuth.mockResolvedValue(null);
    await expect(requireRole("ADMIN")).rejects.toThrow(UnauthorizedError);
  });
});
