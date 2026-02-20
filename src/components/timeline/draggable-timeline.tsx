"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GoalCard } from "./goal-card";
import { reorderGoals } from "@/actions/goal-actions";

interface Subtask {
  id: string;
  name: string;
  completed: boolean;
  dueDate: string | null;
  assignedTo: string[];
  sortOrder: number;
}

interface Comment {
  id: string;
  authorName: string;
  message: string;
  createdAt: string;
}

interface Goal {
  id: string;
  name: string;
  description: string | null;
  color: string;
  sortOrder: number;
  dueDate: string | null;
  assignedTo: string[];
  subtasks: Subtask[];
  comments: Comment[];
}

interface DraggableTimelineProps {
  goals: Goal[];
}

export function DraggableTimeline({ goals: initialGoals }: DraggableTimelineProps) {
  const [goals, setGoals] = useState(initialGoals);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Sync props to state when server data updates
  useEffect(() => {
    setGoals(initialGoals);
  }, [JSON.stringify(initialGoals)]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setGoals((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const newOrder = arrayMove(items, oldIndex, newIndex);

        // Update order in database
        reorderGoals(newOrder.map((goal) => goal.id));

        return newOrder;
      });
    }

    setActiveId(null);
  };

  const activeGoal = activeId ? goals.find((goal) => goal.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={goals.map((g) => g.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-4">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </SortableContext>

      <DragOverlay>
        {activeGoal ? (
          <div className="opacity-50">
            <GoalCard goal={activeGoal} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
