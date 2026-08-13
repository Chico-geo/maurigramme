import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { updateMessageStatusSchema } from "@/lib/schemas/message";

const PAGE_SIZE = 20;

export async function listMessagesAdmin(
  { status, page = 1 }: { status?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = status ? { status: status as never } : undefined;

  const [items, total] = await Promise.all([
    db.message.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.message.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getMessageById(id: string, db: PrismaClient = prisma) {
  const message = await db.message.findUnique({ where: { id } });
  if (!message) throw new NotFoundError(`Message "${id}" not found`);
  return message;
}

export async function updateMessageStatus(id: string, input: unknown, db: PrismaClient = prisma) {
  const { status } = updateMessageStatusSchema.parse(input);
  const existing = await db.message.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Message "${id}" not found`);
  return db.message.update({ where: { id }, data: { status } });
}
