import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { faqSchema, type FaqInput } from "@/lib/schemas/faq";

export function listFaqAdmin(db: PrismaClient = prisma) {
  return db.fAQ.findMany({ orderBy: { order: "asc" } });
}

export async function createFaq(input: unknown, db: PrismaClient = prisma) {
  const data: FaqInput = faqSchema.parse(input);
  return db.fAQ.create({ data });
}

export async function updateFaq(id: string, input: unknown, db: PrismaClient = prisma) {
  const data: FaqInput = faqSchema.parse(input);
  const existing = await db.fAQ.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`FAQ "${id}" not found`);
  return db.fAQ.update({ where: { id }, data });
}

export async function deleteFaq(id: string, db: PrismaClient = prisma) {
  const existing = await db.fAQ.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`FAQ "${id}" not found`);
  await db.fAQ.delete({ where: { id } });
}
