import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getSetting(key: string, db: PrismaClient = prisma) {
  return db.siteSetting.findUnique({ where: { key } });
}

export async function setSetting(key: string, value: unknown, db: PrismaClient = prisma) {
  return db.siteSetting.upsert({
    where: { key },
    update: { value: value as never },
    create: { key, value: value as never },
  });
}
