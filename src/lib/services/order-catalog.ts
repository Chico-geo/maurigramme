import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { updateOrderStatusSchema, updateOrderNotesSchema } from "@/lib/schemas/order";

const PAGE_SIZE = 20;

export async function listOrdersAdmin(
  { q, status, page = 1 }: { q?: string; status?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = {
    ...(status ? { status: status as never } : {}),
    ...(q
      ? {
          OR: [
            { orderNumber: { contains: q } },
            { user: { name: { contains: q } } },
            { user: { email: { contains: q } } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    db.order.findMany({
      where,
      include: { user: true, items: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.order.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getOrderById(id: string, db: PrismaClient = prisma) {
  const order = await db.order.findUnique({
    where: { id },
    include: {
      user: true,
      items: { include: { service: true, servicePackage: true, softwareProduct: true } },
      payments: true,
    },
  });
  if (!order) throw new NotFoundError(`Order "${id}" not found`);
  return order;
}

export async function updateOrderStatus(id: string, input: unknown, db: PrismaClient = prisma) {
  const { status } = updateOrderStatusSchema.parse(input);
  const existing = await db.order.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Order "${id}" not found`);
  return db.order.update({ where: { id }, data: { status } });
}

export async function updateOrderNotes(id: string, input: unknown, db: PrismaClient = prisma) {
  const { notes } = updateOrderNotesSchema.parse(input);
  const existing = await db.order.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Order "${id}" not found`);
  return db.order.update({ where: { id }, data: { notes } });
}
