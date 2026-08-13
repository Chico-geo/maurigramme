import { z } from "zod";

const slugPattern = /^[a-z0-9](-?[a-z0-9])*$/;

export const softwareSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(slugPattern, "must be kebab-case"),
  categoryId: z.string().min(1, "category is required"),
  name: z.string().trim().min(2).max(160),
  logo: z.string().trim().min(1),
  version: z.string().trim().min(1).max(40),
  licenseType: z.enum(["PERPETUAL", "SUBSCRIPTION"]),
  duration: z.enum(["MONTH", "YEAR", "LIFETIME"]),
  price: z.coerce.number().int().min(0),
  availability: z.enum(["IN_STOCK", "MADE_TO_ORDER", "UNAVAILABLE"]),
  overview: z.string().trim().min(10).max(1000),
  features: z.array(z.string().trim().min(1)).optional(),
  requirements: z.array(z.string().trim().min(1)).optional(),
  screenshots: z.array(z.string().trim().min(1)).optional(),
  published: z.boolean().optional(),
});

export type SoftwareInput = z.infer<typeof softwareSchema>;
