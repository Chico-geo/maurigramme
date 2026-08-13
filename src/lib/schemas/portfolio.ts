import { z } from "zod";

const slugPattern = /^[a-z0-9](-?[a-z0-9])*$/;

export const portfolioSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(slugPattern, "must be kebab-case"),
  categoryId: z.string().min(1, "category is required"),
  title: z.string().trim().min(2).max(160),
  span: z.enum(["WIDE", "TALL", "STANDARD"]),
  challenge: z.string().trim().max(2000).optional().or(z.literal("")),
  solution: z.string().trim().max(2000).optional().or(z.literal("")),
  process: z.string().trim().max(2000).optional().or(z.literal("")),
  result: z.string().trim().max(2000).optional().or(z.literal("")),
  gallery: z.array(z.string().trim().min(1)).optional(),
  published: z.boolean().optional(),
});

export type PortfolioInput = z.infer<typeof portfolioSchema>;
