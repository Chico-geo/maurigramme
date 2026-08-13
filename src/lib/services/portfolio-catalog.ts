import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { portfolioSchema, type PortfolioInput } from "@/lib/schemas/portfolio";

const PAGE_SIZE = 20;

export async function listPortfolioAdmin(
  { q, page = 1 }: { q?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = q ? { title: { contains: q } } : undefined;

  const [items, total] = await Promise.all([
    db.portfolioProject.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.portfolioProject.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export function listPortfolioCategories(db: PrismaClient = prisma) {
  return db.portfolioCategory.findMany({ orderBy: { order: "asc" } });
}

export async function createPortfolioProject(input: unknown, db: PrismaClient = prisma) {
  const data: PortfolioInput = portfolioSchema.parse(input);
  return db.portfolioProject.create({ data });
}

export async function updatePortfolioProject(id: string, input: unknown, db: PrismaClient = prisma) {
  const data: PortfolioInput = portfolioSchema.parse(input);
  const existing = await db.portfolioProject.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Portfolio project "${id}" not found`);
  return db.portfolioProject.update({ where: { id }, data });
}

export async function deletePortfolioProject(id: string, db: PrismaClient = prisma) {
  const existing = await db.portfolioProject.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Portfolio project "${id}" not found`);
  await db.portfolioProject.delete({ where: { id } });
}
