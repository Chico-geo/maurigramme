import type { Role } from "@prisma/client";
import { auth } from "@/auth";
import { UnauthorizedError, ForbiddenError } from "@/lib/errors";

/**
 * The only place a Route Handler, Server Action or Server Component should
 * ask "who is this and are they allowed" — `auth()` re-verifies the JWT
 * signature server-side on every call (CLAUDE.md §10: never trust a
 * client-side role check alone). Nothing here reads a role from a request
 * body or a client-supplied header.
 */
export async function requireUser() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError();
  return session.user;
}

export async function requireRole(...roles: readonly Role[]) {
  const user = await requireUser();
  if (!roles.includes(user.role)) throw new ForbiddenError();
  return user;
}

export const requireAdmin = () => requireRole("ADMIN");
