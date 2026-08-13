import { z } from "zod";

export const testimonialSchema = z.object({
  quote: z.string().trim().min(10).max(1000),
  author: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(120),
  published: z.boolean().optional(),
});

export type TestimonialInput = z.infer<typeof testimonialSchema>;
