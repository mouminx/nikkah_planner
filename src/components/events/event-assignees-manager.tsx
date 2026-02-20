"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X } from "lucide-react";
import { updateEventAssignees } from "@/actions/event-actions";
import { useRouter } from "next/navigation";

interface WeddingMember {
  id: string;
  name: string;
  role: string;
}

interface EventAssigneesManagerProps {
  eventId: string;
  currentAssignees: string[];
  weddingMembers: WeddingMember[];
}

export function EventAssigneesManager({
  eventId,
  currentAssignees,
  weddingMembers,
}: EventAssigneesManagerProps) {
  const router = useRouter();
  const [assignees, setAssignees] = useState<string[]>(currentAssignees);
  const [selectedMemberId, setSelectedMemberId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAddAssignee = async () => {
    if (!selectedMemberId) return;

    const selectedMember = weddingMembers.find((m) => m.id === selectedMemberId);
    if (!selectedMember) return;

    // Check if already assigned
    if (assignees.includes(selectedMember.name)) {
      setSelectedMemberId("");
      return;
    }

    const updatedAssignees = [...assignees, selectedMember.name];
    setAssignees(updatedAssignees);
    setSelectedMemberId("");

    setIsLoading(true);
    try {
      await updateEventAssignees(eventId, updatedAssignees);
      router.refresh();
    } catch (error) {
      console.error("Failed to update assignees:", error);
      // Revert on error
      setAssignees(assignees);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveAssignee = async (assignee: string) => {
    const updatedAssignees = assignees.filter((a) => a !== assignee);
    setAssignees(updatedAssignees);

    setIsLoading(true);
    try {
      await updateEventAssignees(eventId, updatedAssignees);
      router.refresh();
    } catch (error) {
      console.error("Failed to update assignees:", error);
      // Revert on error
      setAssignees(assignees);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {assignees.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {assignees.map((assignee) => (
            <Badge key={assignee} variant="secondary" className="flex items-center gap-1">
              {assignee}
              <button
                onClick={() => handleRemoveAssignee(assignee)}
                disabled={isLoading}
                className="hover:text-destructive ml-1"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <Select value={selectedMemberId} onValueChange={setSelectedMemberId} disabled={isLoading}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Select a team member..." />
          </SelectTrigger>
          <SelectContent>
            {weddingMembers
              .filter((member) => !assignees.includes(member.name))
              .map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.name} ({member.role})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        <Button
          onClick={handleAddAssignee}
          disabled={!selectedMemberId || isLoading}
          size="sm"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {assignees.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No team members assigned yet. Add members who will help plan this event.
        </p>
      )}
    </div>
  );
}
