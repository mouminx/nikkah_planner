"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateEventLeadFamily } from "@/actions/event-actions";
import { useRouter } from "next/navigation";
import { GUEST_SIDE_LABELS } from "@/lib/constants";

interface EventLeadFamilyManagerProps {
  eventId: string;
  currentLeadFamily: string;
}

export function EventLeadFamilyManager({
  eventId,
  currentLeadFamily,
}: EventLeadFamilyManagerProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = async (value: string) => {
    setIsLoading(true);
    try {
      await updateEventLeadFamily(eventId, value);
      router.refresh();
    } catch (error) {
      console.error("Failed to update lead family:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Select value={currentLeadFamily} onValueChange={handleChange} disabled={isLoading}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="BRIDE">{GUEST_SIDE_LABELS.BRIDE}</SelectItem>
        <SelectItem value="GROOM">{GUEST_SIDE_LABELS.GROOM}</SelectItem>
        <SelectItem value="MUTUAL">{GUEST_SIDE_LABELS.MUTUAL}</SelectItem>
      </SelectContent>
    </Select>
  );
}
