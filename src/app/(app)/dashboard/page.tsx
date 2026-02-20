import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, ListChecks, Heart } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  // Check if user has any weddings
  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
    include: {
      wedding: {
        include: {
          events: { orderBy: { date: "asc" } },
          guests: true,
          tasks: true,
          members: true,
        },
      },
    },
  });

  if (!membership) {
    redirect("/onboarding");
  }

  const wedding = membership.wedding;
  const upcomingEvents = wedding.events.filter(
    (e) => new Date(e.date) >= new Date()
  );
  const completedTasks = wedding.tasks.filter((t) => t.status === "DONE").length;
  const totalTasks = wedding.tasks.length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{wedding.name}</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here&apos;s your wedding planning overview.
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="glass-stat-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wedding.events.length}</div>
            <p className="text-xs text-muted-foreground">
              {upcomingEvents.length} upcoming
            </p>
          </CardContent>
        </Card>
        <Card className="glass-stat-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Guests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wedding.guests.length}</div>
            <p className="text-xs text-muted-foreground">across all events</p>
          </CardContent>
        </Card>
        <Card className="glass-stat-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {completedTasks}/{totalTasks}
            </div>
            <p className="text-xs text-muted-foreground">completed</p>
          </CardContent>
        </Card>
        <Card className="glass-stat-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Family</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wedding.members.length}</div>
            <p className="text-xs text-muted-foreground">planning together</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-stat-card">
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <ul className="space-y-3">
                {upcomingEvents.slice(0, 3).map((event) => (
                  <li key={event.id} className="flex justify-between items-center">
                    <span className="font-medium">{event.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(event.date).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">No upcoming events</p>
            )}
            <Link
              href="/events"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4 w-full")}
            >
              View All Events
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-stat-card">
          <CardHeader>
            <CardTitle className="text-lg">Guest Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Manage your guest list, track RSVPs, and send invitations.
            </p>
            <Link
              href="/guests"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
            >
              Manage Guests
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-stat-card">
          <CardHeader>
            <CardTitle className="text-lg">Planning Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Track your progress with culturally-aware milestones and tasks.
            </p>
            <Link
              href="/timeline"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
            >
              View Timeline
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
