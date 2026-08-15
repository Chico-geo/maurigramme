import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

/**
 * A hermetic database per test file.
 *
 * This used to be an in-memory SQLite database, which made the suite free to
 * run anywhere. Moving the project to PostgreSQL (ADR-038) took that away:
 * one generated Prisma client serves one dialect, the migration SQL is now
 * Postgres DDL, and there is no maintained in-process Postgres for Prisma 7 —
 * `@prisma/adapter-pglite` does not exist.
 *
 * So these tests now need a real server, addressed by `TEST_DATABASE_URL`.
 * Isolation is preserved by giving each run its own randomly-named schema and
 * dropping it afterwards, rather than by throwing away a file.
 *
 * **They skip when it is unset** — see `hasTestDatabase`. Skipping is the
 * honest outcome: the alternative is a suite that passes without exercising
 * anything, which CLAUDE.md §11 calls a broken test.
 */

export const hasTestDatabase = Boolean(process.env.TEST_DATABASE_URL);

/** Explains the skip once, rather than leaving a silent gap in the output. */
export const noTestDatabaseReason =
  "TEST_DATABASE_URL is not set — database tests need a PostgreSQL server (ADR-038)";

export function createTestDb() {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) throw new Error(noTestDatabaseReason);

  // Schema-per-run, not database-per-run: creating a database needs elevated
  // rights and cannot happen inside a transaction, while a schema is cheap
  // and works on managed Postgres where CREATEDB is not granted.
  const schema = `test_${randomBytes(6).toString("hex")}`;
  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString: url,
      // Applied to every connection the pool opens, unlike a one-off
      // `SET search_path`, which would only bind the single connection that
      // happened to run it.
      options: `-c search_path="${schema}"`,
    }),
  });

  const migrationsDir = join(process.cwd(), "prisma", "migrations");
  const migrationFolders = readdirSync(migrationsDir).filter(
    (name) => name !== "migration_lock.toml",
  );

  return { prisma, migrationsDir, migrationFolders, schema };
}

export async function applyMigrations(
  prisma: PrismaClient,
  migrationsDir: string,
  folders: string[],
  schema?: string,
) {
  if (schema) {
    await prisma.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);
    await prisma.$executeRawUnsafe(`SET search_path TO "${schema}"`);
  }

  for (const folder of folders.sort()) {
    const sql = readFileSync(join(migrationsDir, folder, "migration.sql"), "utf-8");
    // Split on statement boundaries only. Postgres DDL here is one statement
    // per line-group with no function bodies, so `;` is unambiguous — revisit
    // if a migration ever introduces a `DO $$ … $$` block.
    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith("--"));

    for (const statement of statements) {
      await prisma.$executeRawUnsafe(statement);
    }
  }
}

export async function dropTestSchema(prisma: PrismaClient, schema: string) {
  await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
}
