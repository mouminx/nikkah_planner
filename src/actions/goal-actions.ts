"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function createGoal(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) throw new Error("No active wedding");

  const name = formData.get("name") as string;
  const description = formData.get("description") as string | null;
  const color = formData.get("color") as string;

  const maxOrder = await prisma.goal.findFirst({
    where: { weddingId: membership.weddingId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  const goal = await prisma.goal.create({
    data: {
      weddingId: membership.weddingId,
      name,
      description: description || null,
      color: color || "#10b981",
      sortOrder: (maxOrder?.sortOrder ?? -1) + 1,
    },
  });

  revalidatePath("/timeline");
  return goal;
}

export async function createGoalFromTemplate(templateIndex: number) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) throw new Error("No active wedding");

  const { GOAL_TEMPLATES } = await import("@/data/goal-templates");
  const template = GOAL_TEMPLATES[templateIndex];
  if (!template) throw new Error("Template not found");

  const maxOrder = await prisma.goal.findFirst({
    where: { weddingId: membership.weddingId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  const goal = await prisma.goal.create({
    data: {
      weddingId: membership.weddingId,
      name: template.name,
      description: template.description,
      color: template.color,
      sortOrder: (maxOrder?.sortOrder ?? -1) + 1,
      subtasks: {
        create: template.subtasks.map((subtaskName, index) => ({
          name: subtaskName,
          sortOrder: index,
        })),
      },
    },
    include: {
      subtasks: true,
    },
  });

  revalidatePath("/timeline");
  return goal;
}

export async function updateGoal(goalId: string, formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const name = formData.get("name") as string;
  const description = formData.get("description") as string | null;
  const color = formData.get("color") as string;

  await prisma.goal.update({
    where: { id: goalId },
    data: {
      name,
      description: description || null,
      color: color || "#10b981",
    },
  });

  revalidatePath("/timeline");
}

export async function updateGoalDueDate(goalId: string, dueDate: string | null) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.goal.update({
    where: { id: goalId },
    data: {
      dueDate: dueDate ? new Date(dueDate) : null,
    },
  });

  revalidatePath("/timeline");
}

export async function updateGoalAssignees(goalId: string, assignedTo: string[]) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.goal.update({
    where: { id: goalId },
    data: { assignedTo },
  });

  revalidatePath("/timeline");
}

export async function deleteGoal(goalId: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  try {
    await prisma.goal.delete({
      where: { id: goalId },
    });
  } catch (error) {
    // Record might already be deleted - ignore error for idempotency
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      // P2025: Record to delete does not exist
      console.log('Goal already deleted:', goalId);
    } else {
      throw error;
    }
  }

  revalidatePath("/timeline");
}

export async function reorderGoals(goalIds: string[]) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await Promise.all(
    goalIds.map((goalId, index) =>
      prisma.goal.update({
        where: { id: goalId },
        data: { sortOrder: index },
      })
    )
  );

  revalidatePath("/timeline");
}

export async function createSubtask(
  goalId: string,
  name: string,
  dueDate?: string,
  assignedTo?: string[]
) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const maxOrder = await prisma.subtask.findFirst({
    where: { goalId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  const subtask = await prisma.subtask.create({
    data: {
      goalId,
      name,
      dueDate: dueDate ? new Date(dueDate) : null,
      assignedTo: assignedTo || [],
      sortOrder: (maxOrder?.sortOrder ?? -1) + 1,
    },
  });

  revalidatePath("/timeline");
  return subtask;
}

export async function toggleSubtask(subtaskId: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const subtask = await prisma.subtask.findUnique({
    where: { id: subtaskId },
  });

  if (!subtask) throw new Error("Subtask not found");

  await prisma.subtask.update({
    where: { id: subtaskId },
    data: { completed: !subtask.completed },
  });

  revalidatePath("/timeline");
}

export async function updateSubtask(
  subtaskId: string,
  data: { name?: string; dueDate?: string | null; assignedTo?: string[] }
) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.subtask.update({
    where: { id: subtaskId },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.dueDate !== undefined && {
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      }),
      ...(data.assignedTo !== undefined && { assignedTo: data.assignedTo }),
    },
  });

  revalidatePath("/timeline");
}

export async function deleteSubtask(subtaskId: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.subtask.delete({
    where: { id: subtaskId },
  });

  revalidatePath("/timeline");
}

export async function reorderSubtasks(subtaskIds: string[]) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await Promise.all(
    subtaskIds.map((subtaskId, index) =>
      prisma.subtask.update({
        where: { id: subtaskId },
        data: { sortOrder: index },
      })
    )
  );

  revalidatePath("/timeline");
}

export async function createGoalComment(goalId: string, authorName: string, message: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const comment = await prisma.goalComment.create({
    data: {
      goalId,
      authorName,
      message,
    },
  });

  revalidatePath("/timeline");
  return comment;
}
