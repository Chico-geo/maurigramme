import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

/**
 * Moving to PostgreSQL for production (ADR-027): change `prisma/schema.prisma`'s
 * `datasource.provider` to `"postgresql"`, swap this adapter for
 * `@prisma/adapter-pg`, regenerate, and run a fresh migration against the
 * real database — the two dialects cannot share one generated client.
 */
function createClient() {
  const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
  return new PrismaClient({ adapter });
}

// Turbopack/Next dev hot-reloads modules on every save, which would create a
// fresh PrismaClient (and a fresh SQLite connection pool) each time without
// this global cache — a well-known Next.js + Prisma pitfall.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
