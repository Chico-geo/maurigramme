/**
 * Business logic for the `Service` model, independent of HTTP. Route
 * Handlers (`src/app/api/services/`) are thin wrappers around these
 * functions — Server Components or a future admin UI can call them
 * directly, with no request/response round-trip. This is the pattern every
 * other resource follows.
 *
 * Every function takes the Prisma client as its last argument, defaulting
 * to the real singleton — production call sites never pass it, tests pass
 * an in-memory one (`src/lib/test/db.ts`), so tests exercise this exact code
 * against a real SQLite connection instead of a hand-rolled mock.
 */
import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import {
  createServiceSchema,
  updateServiceSchema,
  type CreateServiceInput,
  type UpdateServiceInput,
} from "@/lib/schemas/service";

export function listServices({ includeUnpublished = false } = {}, db: PrismaClient = prisma) {
  return db.service.findMany({
    where: includeUnpublished ? undefined : { published: true },
    include: { category: true, packages: true },
    orderBy: { createdAt: "asc" },
  });
}

const PAGE_SIZE = 20;

export async function listServicesAdmin(
  { q, page = 1 }: { q?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = q
    ? { OR: [{ title: { contains: q } }, { slug: { contains: q } }] }
    : undefined;

  const [items, total] = await Promise.all([
    db.service.findMany({
      where,
      include: { packages: true },
      orderBy: { createdAt: "asc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.service.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getServiceBySlug(slug: string, db: PrismaClient = prisma) {
  const service = await db.service.findUnique({
    where: { slug },
    include: { category: true, packages: true },
  });
  if (!service) throw new NotFoundError(`Service "${slug}" not found`);
  return service;
}

export async function createService(input: unknown, db: PrismaClient = prisma) {
  const data: CreateServiceInput = createServiceSchema.parse(input);
  return db.service.create({ data });
}

export async function updateService(slug: string, input: unknown, db: PrismaClient = prisma) {
  const data: UpdateServiceInput = updateServiceSchema.parse(input);
  const existing = await db.service.findUnique({ where: { slug } });
  if (!existing) throw new NotFoundError(`Service "${slug}" not found`);
  return db.service.update({ where: { slug }, data });
}

export async function deleteService(slug: string, db: PrismaClient = prisma) {
  const existing = await db.service.findUnique({ where: { slug } });
  if (!existing) throw new NotFoundError(`Service "${slug}" not found`);
  await db.service.delete({ where: { slug } });
}

/** `startingPrice: null` clears it back to "contact for pricing" (ADR-023/026). */
export async function updatePackagePrice(
  packageId: string,
  startingPrice: number | null,
  db: PrismaClient = prisma,
) {
  const existing = await db.servicePackage.findUnique({ where: { id: packageId } });
  if (!existing) throw new NotFoundError(`Package "${packageId}" not found`);
  return db.servicePackage.update({ where: { id: packageId }, data: { startingPrice } });
}
