import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EVENT_TYPE_LABELS, EVENT_TYPE_COLORS, GUEST_SIDE_LABELS } from "@/lib/constants";
import { MapPin, Clock, Users, ListChecks } from "lucide-react";
import Link from "next/link";
import { EventsTimeline } from "@/components/events/events-timeline";

export default async function EventsPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  const eventsData = await prisma.event.findMany({
    where: { weddingId: membership.weddingId },
    orderBy: { date: "asc" },
    include: {
      _count: { select: { eventGuests: true } },
      linkedGoal: {
        include: {
          subtasks: true,
        },
      },
    },
  });

  // Serialize dates for client components
  const events = eventsData.map((event) => {
    const totalSubtasks = event.linkedGoal?.subtasks.length || 0;
    const completedSubtasks =
      event.linkedGoal?.subtasks.filter((s) => s.completed).length || 0;
    const progressPercent =
      totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

    return {
      id: event.id,
      name: event.name,
      type: event.type,
      date: event.date.toISOString(),
      venue: event.venue,
      dressCode: event.dressCode,
      guestCount: event._count.eventGuests,
      leadFamily: event.leadFamily,
      assignedTo: event.assignedTo,
      progressPercent,
      totalSubtasks,
      completedSubtasks,
    };
  });

  const totalGuests = eventsData.reduce((sum, e) => sum + e._count.eventGuests, 0);

  return (
    <div>
      <PageHeader
        title="Events"
        description="Manage your wedding events across multiple days"
        action={{ label: "Add Event", href: "/events/new" }}
      />

      <EventsTimeline events={events} totalGuests={totalGuests} />

      {events.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-2">No events yet</p>
            <p className="text-sm text-muted-foreground">
              Add your first event to get started with planning.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {events.map((event, index) => (
            <Link key={event.id} href={`/events/${event.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer relative gradient-border-hover overflow-visible">
                {/* Event Number Badge */}
                <div className="absolute -top-3 -left-3 h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg z-50">
                  {index + 1}
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      className={EVENT_TYPE_COLORS[event.type] || EVENT_TYPE_COLORS.CUSTOM}
                      variant="secondary"
                    >
                      {EVENT_TYPE_LABELS[event.type] || event.type}
                    </Badge>
                    {event.leadFamily && (
                      <Badge variant="outline" className="text-xs">
                        {GUEST_SIDE_LABELS[event.leadFamily]}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg mt-2">{event.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {new Date(event.date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    {event.venue && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {event.venue}
                      </div>
                    )}

                    {/* Quick stats */}
                    <div className="flex items-center gap-3 pt-2 border-t text-xs">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {event.guestCount} guests
                      </div>
                      {event.assignedTo && event.assignedTo.length > 0 && (
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.assignedTo.length} planners
                        </div>
                      )}
                      {event.totalSubtasks > 0 && (
                        <div className="flex items-center gap-1">
                          <ListChecks className="h-3 w-3" />
                          {event.progressPercent}% done
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
