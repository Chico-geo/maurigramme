import { z } from "zod";

export const requestStatuses = ["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"] as const;

export const updateRequestStatusSchema = z.object({ status: z.enum(requestStatuses) });
export const updateRequestNotesSchema = z.object({ notes: z.string().trim().max(2000) });
