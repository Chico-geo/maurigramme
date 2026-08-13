import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { updateRequestStatusSchema, updateRequestNotesSchema } from "@/lib/schemas/project-request";

const PAGE_SIZE = 20;

export async function listRequestsAdmin(
  { status, page = 1 }: { status?: string; page?: number } = {},
  db: PrismaClient = prisma,
) {
  const where = status ? { status: status as never } : undefined;

  const [items, total] = await Promise.all([
    db.projectRequest.findMany({
      where,
      include: { service: true, file: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.projectRequest.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getRequestById(id: string, db: PrismaClient = prisma) {
  const request = await db.projectRequest.findUnique({
    where: { id },
    include: { service: true, file: true, user: true },
  });
  if (!request) throw new NotFoundError(`Request "${id}" not found`);
  return request;
}

export async function updateRequestStatus(id: string, input: unknown, db: PrismaClient = prisma) {
  const { status } = updateRequestStatusSchema.parse(input);
  const existing = await db.projectRequest.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Request "${id}" not found`);
  return db.projectRequest.update({ where: { id }, data: { status } });
}

export async function updateRequestNotes(id: string, input: unknown, db: PrismaClient = prisma) {
  const { notes } = updateRequestNotesSchema.parse(input);
  const existing = await db.projectRequest.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Request "${id}" not found`);
  return db.projectRequest.update({ where: { id }, data: { notes } });
}
