import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/lib/errors";
import { testimonialSchema, type TestimonialInput } from "@/lib/schemas/testimonial";

export function listTestimonialsAdmin(db: PrismaClient = prisma) {
  return db.testimonial.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createTestimonial(input: unknown, db: PrismaClient = prisma) {
  const data: TestimonialInput = testimonialSchema.parse(input);
  return db.testimonial.create({ data });
}

export async function updateTestimonial(id: string, input: unknown, db: PrismaClient = prisma) {
  const data: TestimonialInput = testimonialSchema.parse(input);
  const existing = await db.testimonial.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Testimonial "${id}" not found`);
  return db.testimonial.update({ where: { id }, data });
}

export async function deleteTestimonial(id: string, db: PrismaClient = prisma) {
  const existing = await db.testimonial.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Testimonial "${id}" not found`);
  await db.testimonial.delete({ where: { id } });
}
