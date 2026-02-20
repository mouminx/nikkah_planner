import { z } from "zod";
import { GuestSide } from "@prisma/client";

export const guestSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  side: z.nativeEnum(GuestSide),
  household: z.string().optional(),
  dietaryNeeds: z.string().optional(),
  isVegetarian: z.boolean().default(false),
  plusOneAllowed: z.boolean().default(false),
  plusOneName: z.string().optional(),
  notes: z.string().optional(),
  eventIds: z.array(z.string()).min(1, "Select at least one event"),
});

export type GuestInput = z.infer<typeof guestSchema>;
