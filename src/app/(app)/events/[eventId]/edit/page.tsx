import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updateEvent } from "@/actions/event-actions";
import { EVENT_TYPE_LABELS } from "@/lib/constants";
import Link from "next/link";

export default async function EditEventPage({
  params,
}: {
  params: { eventId: string };
}) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  const event = await prisma.event.findUnique({
    where: { id: params.eventId },
  });

  if (!event || event.weddingId !== membership.weddingId) {
    redirect("/events");
  }

  const eventTypes = Object.entries(EVENT_TYPE_LABELS);

  // Format dates for input fields
  const dateStr = event.date.toISOString().split("T")[0];
  const startTimeStr = event.startTime
    ? new Date(event.startTime).toTimeString().slice(0, 5)
    : "";
  const endTimeStr = event.endTime
    ? new Date(event.endTime).toTimeString().slice(0, 5)
    : "";

  return (
    <div>
      <PageHeader title="Edit Event" description="Update event details" />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Event Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateEvent.bind(null, event.id)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Event Name *</Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g., Mehndi Night"
                defaultValue={event.name}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Event Type *</Label>
              <select
                id="type"
                name="type"
                required
                defaultValue={event.type}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {eventTypes.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Additional details about this event..."
                defaultValue={event.description || ""}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  defaultValue={dateStr}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  name="startTime"
                  type="time"
                  defaultValue={startTimeStr}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="venue">Venue</Label>
              <Input
                id="venue"
                name="venue"
                placeholder="Venue name"
                defaultValue={event.venue || ""}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="venueAddress">Venue Address</Label>
              <Input
                id="venueAddress"
                name="venueAddress"
                placeholder="Full address"
                defaultValue={event.venueAddress || ""}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  name="city"
                  placeholder="City"
                  defaultValue={event.city || ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity</Label>
                <Input
                  id="capacity"
                  name="capacity"
                  type="number"
                  placeholder="Max guests"
                  defaultValue={event.capacity?.toString() || ""}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dressCode">Dress Code</Label>
              <Input
                id="dressCode"
                name="dressCode"
                placeholder="e.g., Green & Gold"
                defaultValue={event.dressCode || ""}
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit">Save Changes</Button>
              <Link href={`/events/${event.id}`}>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
