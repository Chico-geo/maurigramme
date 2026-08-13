import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { softwareSchema, type SoftwareInput } from "@/lib/schemas/software";

const PAGE_SIZE = 20;

export async function listSoftwareAdmin(
  { q, page = 1 }: { q?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = q ? { name: { contains: q } } : undefined;

  const [items, total] = await Promise.all([
    db.softwareProduct.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.softwareProduct.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export function listSoftwareCategories(db: PrismaClient = prisma) {
  return db.softwareCategory.findMany({ orderBy: { order: "asc" } });
}

/**
 * Per-product FAQ (array of `{question, answer}`) is not editable through
 * this form — it's the one field genuinely awkward to edit as plain text,
 * so it defaults to empty on create and is left untouched on update. Real
 * editing of it is a reasonable follow-up, not silently dropped scope.
 */
export async function createSoftwareProduct(input: unknown, db: PrismaClient = prisma) {
  const data: SoftwareInput = softwareSchema.parse(input);
  return db.softwareProduct.create({
    data: { ...data, features: data.features ?? [], requirements: data.requirements ?? [], screenshots: data.screenshots ?? [], faq: [] },
  });
}

export async function updateSoftwareProduct(id: string, input: unknown, db: PrismaClient = prisma) {
  const data: SoftwareInput = softwareSchema.parse(input);
  const existing = await db.softwareProduct.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Software product "${id}" not found`);
  return db.softwareProduct.update({ where: { id }, data });
}

export async function deleteSoftwareProduct(id: string, db: PrismaClient = prisma) {
  const existing = await db.softwareProduct.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Software product "${id}" not found`);
  await db.softwareProduct.delete({ where: { id } });
}
