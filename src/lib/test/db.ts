import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

/**
 * A fresh, hermetic `:memory:` database per test file — no shared state
 * between test runs, nothing to clean up afterward. The schema is applied
 * by replaying the real migration SQL (`prisma/migrations/`), so tests run
 * against exactly what production would run, not a hand-maintained copy of
 * the schema.
 */
export function createTestDb() {
  const adapter = new PrismaBetterSqlite3({ url: ":memory:" });
  const prisma = new PrismaClient({ adapter });

  const migrationsDir = join(process.cwd(), "prisma", "migrations");
  const migrationFolders = readdirSync(migrationsDir).filter((name) => name !== "migration_lock.toml");

  return { prisma, migrationsDir, migrationFolders };
}

export async function applyMigrations(prisma: PrismaClient, migrationsDir: string, folders: string[]) {
  for (const folder of folders.sort()) {
    const sql = readFileSync(join(migrationsDir, folder, "migration.sql"), "utf-8");
    const statements = sql.split(";").map((s) => s.trim()).filter(Boolean);
    for (const statement of statements) {
      await prisma.$executeRawUnsafe(statement);
    }
  }
}
