import { z } from "zod";

export const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  order: z.coerce.number().int().min(0).default(0),
  published: z.boolean().optional(),
});

export type FaqInput = z.infer<typeof faqSchema>;
