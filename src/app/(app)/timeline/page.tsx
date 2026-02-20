import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { DraggableTimeline } from "@/components/timeline/draggable-timeline";
import { AddGoalDialog } from "@/components/timeline/add-goal-dialog";
import { TimelineHeader } from "@/components/timeline/timeline-header";

export default async function TimelinePage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  // Fetch events to determine wedding date
  const eventsData = await prisma.event.findMany({
    where: { weddingId: membership.weddingId },
    orderBy: { date: "asc" },
  });

  // Find SHAADI event or use the last event as the main wedding date
  const shaadiEvent = eventsData.find((e) => e.type === "SHAADI");
  const weddingDate = shaadiEvent
    ? shaadiEvent.date
    : eventsData.length > 0
    ? eventsData[eventsData.length - 1].date
    : null;

  const goalsData = await prisma.goal.findMany({
    where: { weddingId: membership.weddingId },
    orderBy: { sortOrder: "asc" },
    include: {
      subtasks: {
        orderBy: { sortOrder: "asc" },
      },
      comments: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  // Serialize dates for client components
  const goals = goalsData.map((goal) => ({
    id: goal.id,
    name: goal.name,
    description: goal.description,
    color: goal.color,
    sortOrder: goal.sortOrder,
    dueDate: goal.dueDate ? goal.dueDate.toISOString() : null,
    assignedTo: goal.assignedTo,
    subtasks: goal.subtasks.map((subtask) => ({
      id: subtask.id,
      name: subtask.name,
      completed: subtask.completed,
      sortOrder: subtask.sortOrder,
      dueDate: subtask.dueDate ? subtask.dueDate.toISOString() : null,
      assignedTo: subtask.assignedTo,
    })),
    comments: goal.comments.map((comment) => ({
      id: comment.id,
      authorName: comment.authorName,
      message: comment.message,
      createdAt: comment.createdAt.toISOString(),
    })),
  }));

  const totalSubtasks = goals.reduce((sum, g) => sum + g.subtasks.length, 0);
  const completedSubtasks = goals.reduce(
    (sum, g) => sum + g.subtasks.filter((s) => s.completed).length,
    0
  );

  // Serialize events for client components
  const events = eventsData.map((event) => ({
    id: event.id,
    name: event.name,
    type: event.type,
    date: event.date.toISOString(),
  }));

  return (
    <div>
      <PageHeader
        title="Planning Timeline"
        description="Drag and drop goals to organize your wedding planning"
      />

      <TimelineHeader
        weddingDate={weddingDate ? weddingDate.toISOString() : null}
        totalSubtasks={totalSubtasks}
        completedSubtasks={completedSubtasks}
        goals={goals}
        events={events}
      />

      <div className="mt-6">
        <AddGoalDialog />
      </div>

      {goals.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-2">No goals yet</p>
            <p className="text-sm text-muted-foreground">
              Click "Add Goal" to get started with templates or create your own.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-6">
          <DraggableTimeline goals={goals} />
        </div>
      )}
    </div>
  );
}
