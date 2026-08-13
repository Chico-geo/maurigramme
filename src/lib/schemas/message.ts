import { z } from "zod";

export const messageStatuses = ["UNREAD", "READ", "REPLIED", "ARCHIVED"] as const;

export const updateMessageStatusSchema = z.object({ status: z.enum(messageStatuses) });
