"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Plus, Trash2, Check, Calendar, Edit2, X, User, MessageCircle, Send, ChevronDown, ChevronUp, Users } from "lucide-react";
import { createSubtask, toggleSubtask, updateSubtask, deleteSubtask, deleteGoal, updateGoalDueDate, updateGoalAssignees, createGoalComment } from "@/actions/goal-actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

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
  dueDate: string | null;
  assignedTo: string[];
  sortOrder: number;
  subtasks: Subtask[];
  comments: Comment[];
}

interface GoalCardProps {
  goal: Goal;
}

const FAMILY_MEMBERS = ["Mama", "Baba", "Maryam", "Safiya", "Hammaad", "Zarah"];

export function GoalCard({ goal }: GoalCardProps) {
  const router = useRouter();
  const [newSubtaskName, setNewSubtaskName] = useState("");
  const [newSubtaskDueDate, setNewSubtaskDueDate] = useState("");
  const [newSubtaskAssignees, setNewSubtaskAssignees] = useState<string[]>([]);
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);

  const [editingSubtaskId, setEditingSubtaskId] = useState<string | null>(null);
  const [editSubtaskName, setEditSubtaskName] = useState("");
  const [editSubtaskDueDate, setEditSubtaskDueDate] = useState("");
  const [editSubtaskAssignees, setEditSubtaskAssignees] = useState<string[]>([]);

  const [newComment, setNewComment] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("You");

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: goal.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Force collapsed state to persist during drag
  const shouldShowContent = !isCollapsed && !isDragging;

  const handleAddSubtask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskName.trim()) return;

    // Validate due date constraint
    if (newSubtaskDueDate && goal.dueDate) {
      const subtaskDate = new Date(newSubtaskDueDate);
      const goalDate = new Date(goal.dueDate);
      if (subtaskDate > goalDate) {
        alert("Subtask due date must be on or before the goal due date");
        return;
      }
    }

    await createSubtask(goal.id, newSubtaskName, newSubtaskDueDate || undefined, newSubtaskAssignees);
    setNewSubtaskName("");
    setNewSubtaskDueDate("");
    setNewSubtaskAssignees([]);
    setIsAddingSubtask(false);
    router.refresh();
  };

  const startEditSubtask = (subtask: Subtask) => {
    setEditingSubtaskId(subtask.id);
    setEditSubtaskName(subtask.name);
    setEditSubtaskDueDate(subtask.dueDate ? new Date(subtask.dueDate).toISOString().split("T")[0] : "");
    setEditSubtaskAssignees(subtask.assignedTo);
  };

  const handleEditSubtask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSubtaskId || !editSubtaskName.trim()) return;

    // Validate due date constraint
    if (editSubtaskDueDate && goal.dueDate) {
      const subtaskDate = new Date(editSubtaskDueDate);
      const goalDate = new Date(goal.dueDate);
      if (subtaskDate > goalDate) {
        alert("Subtask due date must be on or before the goal due date");
        return;
      }
    }

    await updateSubtask(editingSubtaskId, {
      name: editSubtaskName,
      dueDate: editSubtaskDueDate || null,
      assignedTo: editSubtaskAssignees,
    });
    setEditingSubtaskId(null);
    router.refresh();
  };

  const cancelEditSubtask = () => {
    setEditingSubtaskId(null);
    setEditSubtaskName("");
    setEditSubtaskDueDate("");
    setEditSubtaskAssignees([]);
  };

  const handleToggleSubtask = async (subtaskId: string) => {
    await toggleSubtask(subtaskId);
    router.refresh();
  };

  const handleDeleteSubtask = async (subtaskId: string) => {
    await deleteSubtask(subtaskId);
    router.refresh();
  };

  const handleDeleteGoal = async () => {
    await deleteGoal(goal.id);
    setShowDeleteDialog(false);
    router.refresh();
  };

  const completedCount = goal.subtasks.filter((s) => s.completed).length;
  const totalCount = goal.subtasks.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const handleDueDateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    await updateGoalDueDate(goal.id, e.target.value || null);
    router.refresh();
  };

  const handleGoalAssigneeToggle = async (member: string) => {
    const newAssignees = goal.assignedTo.includes(member)
      ? goal.assignedTo.filter((m) => m !== member)
      : [...goal.assignedTo, member];
    await updateGoalAssignees(goal.id, newAssignees);
    router.refresh();
  };

  const toggleSubtaskAssignee = (assignees: string[], member: string, setter: (value: string[]) => void) => {
    if (assignees.includes(member)) {
      setter(assignees.filter((m) => m !== member));
    } else {
      setter([...assignees, member]);
    }
  };

  const formatDaysUntil = (date: string | null) => {
    if (!date) return null;
    const today = new Date();
    const dueDate = new Date(date);
    const days = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return `${Math.abs(days)}d overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "1 day left";
    return `${days} days left`;
  };

  const getMaxSubtaskDate = () => {
    if (!goal.dueDate) return undefined;
    return new Date(goal.dueDate).toISOString().split("T")[0];
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    await createGoalComment(goal.id, selectedAuthor, newComment);
    setNewComment("");
    router.refresh();
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="border-l-4 gradient-border-hover" style={{ borderLeftColor: goal.color }}>
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <button
              className="cursor-grab active:cursor-grabbing mt-1 text-muted-foreground hover:text-foreground"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-5 w-5" />
            </button>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-1">
                  <CardTitle className="text-lg">{goal.name}</CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                  >
                    {isCollapsed ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronUp className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                {shouldShowContent && (
                  <div className="flex items-center gap-2">
                  <div className="flex flex-col items-end">
                    <Input
                      type="date"
                      value={goal.dueDate ? new Date(goal.dueDate).toISOString().split("T")[0] : ""}
                      onChange={handleDueDateChange}
                      className="h-8 w-40 text-xs"
                      placeholder="Set due date"
                    />
                    {goal.dueDate && (
                      <span className="text-xs text-muted-foreground mt-1">
                        {formatDaysUntil(goal.dueDate)}
                      </span>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => setShowDeleteDialog(true)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                )}
              </div>

              {/* Collapsed View - Quick Info */}
              {(isCollapsed || isDragging) && (
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 text-sm">
                    <div
                      className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border border-gray-300 dark:border-gray-600"
                      title={`${completedCount} of ${totalCount} completed`}
                    >
                      <div
                        className="h-full transition-all relative"
                        style={{
                          width: `${progress}%`,
                          backgroundColor: goal.color,
                          boxShadow: progress > 0 ? `0 0 16px 2px ${goal.color}, inset 0 0 8px ${goal.color}` : 'none',
                          filter: progress > 0 ? `drop-shadow(0 0 6px ${goal.color})` : 'none',
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{Math.round(progress)}%</span>
                  </div>
                  {goal.assignedTo.length > 0 && (
                    <Badge variant="secondary" className="text-xs flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {goal.assignedTo.length}
                    </Badge>
                  )}
                  {goal.comments.length > 0 && (
                    <Badge variant="secondary" className="text-xs flex items-center gap-1">
                      <MessageCircle className="h-3 w-3" />
                      {goal.comments.length}
                    </Badge>
                  )}
                  {goal.dueDate && (
                    <Badge variant="outline" className="text-xs flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDaysUntil(goal.dueDate)}
                    </Badge>
                  )}
                </div>
              )}

              {/* Expanded View Content */}
              {shouldShowContent && (
                <>
              {goal.description && (
                <p className="text-sm text-muted-foreground mt-1">{goal.description}</p>
              )}

              {/* Goal Assignees */}
              <div className="mt-2">
                <Label className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <User className="h-3 w-3" />
                  Assigned to
                </Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {FAMILY_MEMBERS.map((member) => (
                    <Badge
                      key={member}
                      variant={goal.assignedTo.includes(member) ? "default" : "outline"}
                      className="cursor-pointer text-xs"
                      style={goal.assignedTo.includes(member) ? { backgroundColor: goal.color, borderColor: goal.color } : {}}
                      onClick={() => handleGoalAssigneeToggle(member)}
                    >
                      {member}
                    </Badge>
                  ))}
                </div>
              </div>

          {totalCount > 0 && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>
                  {completedCount} of {totalCount} completed
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border border-gray-300 dark:border-gray-600">
                <div
                  className="h-full transition-all duration-300 relative"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: goal.color,
                    boxShadow: progress > 0 ? `0 0 16px 2px ${goal.color}, inset 0 0 8px ${goal.color}` : 'none',
                    filter: progress > 0 ? `drop-shadow(0 0 6px ${goal.color})` : 'none',
                  }}
                />
              </div>
            </div>
          )}
          </>
              )}
            </div>
          </div>
        </CardHeader>

        {shouldShowContent && (
        <CardContent className="space-y-2">
          {goal.subtasks
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((subtask) => (
              <div key={subtask.id}>
                {editingSubtaskId === subtask.id ? (
                  <form onSubmit={handleEditSubtask} className="space-y-2 p-2 border rounded-md bg-muted/20">
                    <div className="space-y-1">
                      <Label htmlFor={`edit-subtask-name-${subtask.id}`} className="text-xs">
                        Task Name
                      </Label>
                      <Input
                        id={`edit-subtask-name-${subtask.id}`}
                        value={editSubtaskName}
                        onChange={(e) => setEditSubtaskName(e.target.value)}
                        placeholder="Enter task name"
                        autoFocus
                        className="h-9"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`edit-subtask-due-${subtask.id}`} className="text-xs">
                        Due Date (optional)
                      </Label>
                      <Input
                        id={`edit-subtask-due-${subtask.id}`}
                        type="date"
                        value={editSubtaskDueDate}
                        onChange={(e) => setEditSubtaskDueDate(e.target.value)}
                        max={getMaxSubtaskDate()}
                        className="h-9"
                      />
                      {goal.dueDate && (
                        <p className="text-xs text-muted-foreground">Must be on or before {new Date(goal.dueDate).toLocaleDateString()}</p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Assigned to</Label>
                      <div className="flex flex-wrap gap-1">
                        {FAMILY_MEMBERS.map((member) => (
                          <Badge
                            key={member}
                            variant={editSubtaskAssignees.includes(member) ? "default" : "outline"}
                            className="cursor-pointer text-xs"
                            onClick={() => toggleSubtaskAssignee(editSubtaskAssignees, member, setEditSubtaskAssignees)}
                          >
                            {member}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit" size="sm">
                        Save
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={cancelEditSubtask}
                      >
                        <X className="h-3 w-3 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-start gap-2 p-2 rounded-md hover:bg-muted/50 group">
                    <button
                      onClick={() => handleToggleSubtask(subtask.id)}
                      className={`flex items-center justify-center h-5 w-5 rounded border-2 transition-colors flex-shrink-0 mt-0.5 ${
                        subtask.completed
                          ? "bg-primary border-primary"
                          : "border-muted-foreground/30 hover:border-primary"
                      }`}
                    >
                      {subtask.completed && <Check className="h-3 w-3 text-primary-foreground" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-sm block ${
                          subtask.completed ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {subtask.name}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        {subtask.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {new Date(subtask.dueDate).toLocaleDateString()}
                          </div>
                        )}
                        {subtask.assignedTo.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {subtask.assignedTo.map((assignee) => (
                              <Badge key={assignee} variant="secondary" className="text-xs h-5">
                                {assignee}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => startEditSubtask(subtask)}
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleDeleteSubtask(subtask.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}

          {isAddingSubtask ? (
            <form onSubmit={handleAddSubtask} className="space-y-2 p-2 border rounded-md">
              <div className="space-y-1">
                <Label htmlFor="subtask-name" className="text-xs">
                  Task Name
                </Label>
                <Input
                  id="subtask-name"
                  value={newSubtaskName}
                  onChange={(e) => setNewSubtaskName(e.target.value)}
                  placeholder="Enter task name"
                  autoFocus
                  className="h-9"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="subtask-due" className="text-xs">
                  Due Date (optional)
                </Label>
                <Input
                  id="subtask-due"
                  type="date"
                  value={newSubtaskDueDate}
                  onChange={(e) => setNewSubtaskDueDate(e.target.value)}
                  max={getMaxSubtaskDate()}
                  className="h-9"
                />
                {goal.dueDate && (
                  <p className="text-xs text-muted-foreground">Must be on or before {new Date(goal.dueDate).toLocaleDateString()}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Assigned to</Label>
                <div className="flex flex-wrap gap-1">
                  {FAMILY_MEMBERS.map((member) => (
                    <Badge
                      key={member}
                      variant={newSubtaskAssignees.includes(member) ? "default" : "outline"}
                      className="cursor-pointer text-xs"
                      onClick={() => toggleSubtaskAssignee(newSubtaskAssignees, member, setNewSubtaskAssignees)}
                    >
                      {member}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm">
                  Add
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsAddingSubtask(false);
                    setNewSubtaskName("");
                    setNewSubtaskDueDate("");
                    setNewSubtaskAssignees([]);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-muted-foreground hover:text-foreground"
              onClick={() => setIsAddingSubtask(true)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Subtask
            </Button>
          )}

          {/* Comments Section */}
          <div className="mt-6 pt-4 border-t">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm font-medium">Team Comments</h4>
              <Badge variant="secondary" className="text-xs">
                {goal.comments.length}
              </Badge>
            </div>

            {/* Comments List */}
            <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
              {goal.comments.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No comments yet. Start the conversation!
                </p>
              ) : (
                goal.comments.map((comment) => (
                  <div key={comment.id} className="bg-muted/30 rounded-lg p-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold">{comment.authorName}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(comment.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-sm mt-1">{comment.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="space-y-2">
              <div className="flex gap-2">
                <select
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                  className="h-9 px-2 rounded-md border border-input bg-background text-xs"
                >
                  <option value="You">You</option>
                  {FAMILY_MEMBERS.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
                <Input
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="h-9 text-sm flex-1"
                />
                <Button type="submit" size="sm" disabled={!newComment.trim()}>
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </form>
          </div>
        </CardContent>
        )}
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Goal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{goal.name}" and all its subtasks and comments? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteGoal}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
