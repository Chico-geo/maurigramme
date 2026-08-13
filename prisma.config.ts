import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Plain `dotenv` (unlike Next's own runtime) only reads `.env` by default —
// this project's convention, set in `.env.example`, is `.env.local`.
config({ path: ".env.local" });

/**
 * CLI-only config (`migrate`, `generate`, `studio`). Prisma 7 no longer reads
 * the connection URL from `schema.prisma` — the runtime client needs an
 * explicit driver adapter instead, wired in `src/lib/prisma.ts`.
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
