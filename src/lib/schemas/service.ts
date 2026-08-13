import { z } from "zod";

const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const createServiceSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(slugPattern, "must be kebab-case"),
  categoryId: z.string().min(1).optional(),
  icon: z.string().min(1),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(10).max(500),
  deliverables: z.array(z.string().trim().min(1)).min(1),
  published: z.boolean().optional(),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
