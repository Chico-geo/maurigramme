import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

/**
 * PostgreSQL, everywhere (ADR-038).
 *
 * This file used to branch on the shape of `DATABASE_URL` and pick between the
 * SQLite and Postgres adapters at runtime. That could never have worked: the
 * generated client is dialect-specific, resolved at `prisma generate` time, so
 * a client generated for SQLite cannot speak to Postgres however the adapter is
 * configured. `schema.prisma` said so in a comment while this file did the
 * opposite. There is one dialect now, and it is Postgres.
 *
 * **Constructed lazily, on first property access.** `src/proxy.ts` imports
 * `@/auth`, which imports this module, so a client built at import time would
 * be built on *every* request to *every* route — including the entirely static
 * marketing pages, which never touch the database. Worse, on a deployment
 * without `DATABASE_URL` set that construction throws, and the whole site
 * fails rather than just the handful of routes that need data. Deferring it
 * means the cost and the failure both land only where a query is actually
 * issued.
 */
function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL;

  if (!url) {
    // Reached only if something genuinely queries the database. Named
    // explicitly because the alternative is a driver-level error that reads
    // like a network fault rather than a missing configuration value.
    throw new Error(
      "DATABASE_URL is not set. Database-backed routes (sign-in, /admin, the " +
        "request form) cannot run without it; static pages do not need it.",
    );
  }

  // `PrismaPg` takes a node-postgres `PoolConfig`, so the key is
  // `connectionString` — not `url`, which it silently ignores.
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
}

// Turbopack/Next dev hot-reloads modules on every save, which would create a
// fresh PrismaClient (and a fresh connection pool) each time without this
// global cache — a well-known Next.js + Prisma pitfall.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

let instance: PrismaClient | undefined;

function resolve(): PrismaClient {
  instance ??= globalForPrisma.prisma ?? createClient();
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = instance;
  return instance;
}

/**
 * A stand-in that forwards to the real client on first use. Callers see an
 * ordinary `PrismaClient`, so no call site changes.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property, receiver) {
    return Reflect.get(resolve(), property, receiver);
  },
  has(_target, property) {
    return Reflect.has(resolve(), property);
  },
});
