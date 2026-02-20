import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EVENT_TYPE_LABELS, EVENT_TYPE_COLORS, GUEST_SIDE_LABELS } from "@/lib/constants";
import { Calendar, MapPin, Clock, Users, Target, ListChecks, Pencil } from "lucide-react";
import Link from "next/link";
import { EventAssigneesManager } from "@/components/events/event-assignees-manager";
import { EventLeadFamilyManager } from "@/components/events/event-lead-family-manager";

export default async function EventDetailPage({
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
    include: {
      eventGuests: {
        include: {
          guest: true,
        },
      },
      linkedGoal: {
        include: {
          subtasks: {
            orderBy: { sortOrder: "asc" },
          },
        },
      },
    },
  });

  if (!event || event.weddingId !== membership.weddingId) {
    redirect("/events");
  }

  // Fetch all wedding members for the planning team selection
  const weddingMembers = await prisma.weddingMember.findMany({
    where: { weddingId: membership.weddingId, isActive: true },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  const totalSubtasks = event.linkedGoal?.subtasks.length || 0;
  const completedSubtasks =
    event.linkedGoal?.subtasks.filter((s) => s.completed).length || 0;
  const progressPercent =
    totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  return (
    <div>
      <PageHeader
        title={event.name}
        description={EVENT_TYPE_LABELS[event.type] || event.type}
        action={{ label: "Edit Event", href: `/events/${event.id}/edit`, icon: Pencil }}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Event Details Card */}
        <Card className="gradient-border-hover">
          <CardHeader>
            <CardTitle>Event Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                className={EVENT_TYPE_COLORS[event.type] || EVENT_TYPE_COLORS.CUSTOM}
                variant="secondary"
              >
                {EVENT_TYPE_LABELS[event.type] || event.type}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Date</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>

              {event.venue && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Venue</div>
                    <div className="text-sm text-muted-foreground">{event.venue}</div>
                    {event.venueAddress && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {event.venueAddress}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {(event.startTime || event.endTime) && (
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Time</div>
                    <div className="text-sm text-muted-foreground">
                      {event.startTime &&
                        new Date(event.startTime).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      {event.startTime && event.endTime && " - "}
                      {event.endTime &&
                        new Date(event.endTime).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                    </div>
                  </div>
                </div>
              )}

              {event.dressCode && (
                <div>
                  <div className="font-medium">Dress Code</div>
                  <div className="text-sm text-muted-foreground">{event.dressCode}</div>
                </div>
              )}

              {event.description && (
                <div>
                  <div className="font-medium">Description</div>
                  <div className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {event.description}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Collaboration Card */}
        <div className="space-y-6">
          <Card className="gradient-border-hover">
            <CardHeader>
              <CardTitle>Collaboration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="font-medium mb-2">Lead Family</div>
                <EventLeadFamilyManager
                  eventId={event.id}
                  currentLeadFamily={event.leadFamily || "MUTUAL"}
                />
              </div>

              <div>
                <div className="font-medium mb-2">Planning Team</div>
                <EventAssigneesManager
                  eventId={event.id}
                  currentAssignees={event.assignedTo}
                  weddingMembers={weddingMembers.map((m) => ({
                    id: m.userId,
                    name: m.user.name || m.user.email || "Unknown",
                    role: m.role,
                  }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* To-Do Completion Card */}
          {event.linkedGoal && (
            <Card className="gradient-border-hover">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Planning Checklist</CardTitle>
                  <Link
                    href="/timeline"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <ListChecks className="h-4 w-4" />
                    View in Timeline
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {completedSubtasks} of {totalSubtasks} tasks ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-orange-500 rounded-full h-3 transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    This event has a linked planning checklist on the Timeline page. Tasks
                    completed there will be reflected here.
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Guest List Card */}
      <Card className="gradient-border-hover mt-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Guest List</CardTitle>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {event.eventGuests.length} guests
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {event.eventGuests.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No guests assigned to this event yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium text-sm">Name</th>
                    <th className="text-left p-3 font-medium text-sm">Side</th>
                    <th className="text-left p-3 font-medium text-sm">RSVP Status</th>
                    <th className="text-left p-3 font-medium text-sm">Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {event.eventGuests.map((eg) => (
                    <tr key={eg.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="p-3">
                        <div className="font-medium">
                          {eg.guest.firstName} {eg.guest.lastName}
                        </div>
                        {eg.guest.household && (
                          <div className="text-xs text-muted-foreground">
                            {eg.guest.household}
                          </div>
                        )}
                      </td>
                      <td className="p-3">
                        <Badge variant="outline">
                          {GUEST_SIDE_LABELS[eg.guest.side]}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge
                          variant={
                            eg.rsvpStatus === "CONFIRMED"
                              ? "default"
                              : eg.rsvpStatus === "DECLINED"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {eg.rsvpStatus}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="text-sm">
                          {eg.guest.email && (
                            <div className="text-muted-foreground">{eg.guest.email}</div>
                          )}
                          {eg.guest.phone && (
                            <div className="text-muted-foreground">{eg.guest.phone}</div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
