"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { eventSchema } from "@/lib/validations/event";

export async function createEvent(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) throw new Error("No active wedding");

  const rawData = {
    name: formData.get("name"),
    type: formData.get("type"),
    description: formData.get("description") || undefined,
    date: formData.get("date"),
    startTime: formData.get("startTime") || undefined,
    endTime: formData.get("endTime") || undefined,
    venue: formData.get("venue") || undefined,
    venueAddress: formData.get("venueAddress") || undefined,
    city: formData.get("city") || undefined,
    dressCode: formData.get("dressCode") || undefined,
    capacity: formData.get("capacity") || undefined,
  };

  const validated = eventSchema.parse(rawData);

  // Get the highest sort order for goals
  const lastGoal = await prisma.goal.findFirst({
    where: { weddingId: membership.weddingId },
    orderBy: { sortOrder: "desc" },
  });

  const goalSortOrder = (lastGoal?.sortOrder ?? -1) + 1;

  // Create a linked goal checklist
  const goal = await prisma.goal.create({
    data: {
      weddingId: membership.weddingId,
      name: `${validated.name} Checklist`,
      description: `Planning checklist for ${validated.name}`,
      color: "#ec4899", // Pink color for event checklists
      dueDate: new Date(validated.date),
      sortOrder: goalSortOrder,
      isEventChecklist: true,
    },
  });

  const event = await prisma.event.create({
    data: {
      weddingId: membership.weddingId,
      name: validated.name,
      type: validated.type,
      description: validated.description,
      date: new Date(validated.date),
      startTime: validated.startTime ? new Date(`${validated.date}T${validated.startTime}`) : null,
      endTime: validated.endTime ? new Date(`${validated.date}T${validated.endTime}`) : null,
      venue: validated.venue,
      venueAddress: validated.venueAddress,
      city: validated.city,
      dressCode: validated.dressCode,
      capacity: validated.capacity,
      linkedGoalId: goal.id,
    },
  });

  revalidatePath("/events");
  revalidatePath("/timeline");
  redirect("/events");
}

export async function updateEvent(eventId: string, formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rawData = {
    name: formData.get("name"),
    type: formData.get("type"),
    description: formData.get("description") || undefined,
    date: formData.get("date"),
    startTime: formData.get("startTime") || undefined,
    endTime: formData.get("endTime") || undefined,
    venue: formData.get("venue") || undefined,
    venueAddress: formData.get("venueAddress") || undefined,
    city: formData.get("city") || undefined,
    dressCode: formData.get("dressCode") || undefined,
    capacity: formData.get("capacity") || undefined,
  };

  const validated = eventSchema.parse(rawData);

  await prisma.event.update({
    where: { id: eventId },
    data: {
      name: validated.name,
      type: validated.type,
      description: validated.description,
      date: new Date(validated.date),
      startTime: validated.startTime ? new Date(`${validated.date}T${validated.startTime}`) : null,
      endTime: validated.endTime ? new Date(`${validated.date}T${validated.endTime}`) : null,
      venue: validated.venue,
      venueAddress: validated.venueAddress,
      city: validated.city,
      dressCode: validated.dressCode,
      capacity: validated.capacity,
    },
  });

  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
  redirect("/events");
}

export async function updateEventAssignees(eventId: string, assignedTo: string[]) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  // Update the event
  const event = await prisma.event.update({
    where: { id: eventId },
    data: { assignedTo },
  });

  // Also update the linked goal if it exists
  if (event.linkedGoalId) {
    await prisma.goal.update({
      where: { id: event.linkedGoalId },
      data: { assignedTo },
    });
  }

  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
  revalidatePath("/timeline");
  return event;
}

export async function updateEventLeadFamily(eventId: string, leadFamily: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const event = await prisma.event.update({
    where: { id: eventId },
    data: { leadFamily: leadFamily as any },
  });

  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
  return event;
}
