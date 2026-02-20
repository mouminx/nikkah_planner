"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { guestSchema } from "@/lib/validations/guest";

export async function createGuest(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) throw new Error("No active wedding");

  const eventIds = formData.getAll("eventIds");

  const rawData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email") || "",
    phone: formData.get("phone") || undefined,
    side: formData.get("side"),
    household: formData.get("household") || undefined,
    dietaryNeeds: formData.get("dietaryNeeds") || undefined,
    isVegetarian: formData.get("isVegetarian") === "on",
    plusOneAllowed: formData.get("plusOneAllowed") === "on",
    plusOneName: formData.get("plusOneName") || undefined,
    notes: formData.get("notes") || undefined,
    eventIds: eventIds,
  };

  const validated = guestSchema.parse(rawData);

  const guest = await prisma.guest.create({
    data: {
      weddingId: membership.weddingId,
      firstName: validated.firstName,
      lastName: validated.lastName,
      email: validated.email || null,
      phone: validated.phone,
      side: validated.side,
      household: validated.household,
      dietaryNeeds: validated.dietaryNeeds,
      isVegetarian: validated.isVegetarian,
      plusOneAllowed: validated.plusOneAllowed,
      plusOneName: validated.plusOneName,
      notes: validated.notes,
      eventGuests: {
        create: validated.eventIds.map((eventId) => ({
          eventId: eventId as string,
        })),
      },
    },
  });

  revalidatePath("/guests");
  redirect("/guests");
}
