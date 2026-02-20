import { z } from "zod";
import { EventType } from "@prisma/client";

export const eventSchema = z.object({
  name: z.string().min(1, "Event name is required").max(100),
  type: z.nativeEnum(EventType),
  description: z.string().max(2000).optional(),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  venue: z.string().max(200).optional(),
  venueAddress: z.string().max(500).optional(),
  city: z.string().max(100).optional(),
  dressCode: z.string().max(100).optional(),
  capacity: z.coerce.number().int().positive().optional(),
});

export type EventInput = z.infer<typeof eventSchema>;
