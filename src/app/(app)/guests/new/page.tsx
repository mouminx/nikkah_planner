import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createGuest } from "@/actions/guest-actions";
import { GUEST_SIDE_LABELS } from "@/lib/constants";
import { GuestSide } from "@prisma/client";

export default async function NewGuestPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  const events = await prisma.event.findMany({
    where: { weddingId: membership.weddingId },
    orderBy: { date: "asc" },
  });

  const guestSides = Object.entries(GUEST_SIDE_LABELS);

  return (
    <div>
      <PageHeader title="Add Guest" description="Add a new guest to your wedding" />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Guest Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createGuest} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" name="firstName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" name="lastName" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="side">Guest Side *</Label>
                <select
                  id="side"
                  name="side"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {guestSides.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="household">Household</Label>
                <Input id="household" name="household" placeholder="e.g., Khan Family" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Invite to Events * (select at least one)</Label>
              <div className="grid grid-cols-2 gap-3 p-4 border rounded-md">
                {events.length === 0 ? (
                  <p className="text-sm text-muted-foreground col-span-2">
                    No events created yet. Create events first.
                  </p>
                ) : (
                  events.map((event) => (
                    <label key={event.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="eventIds"
                        value={event.id}
                        className="rounded border-input"
                      />
                      <span className="text-sm">{event.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {new Date(event.date).toLocaleDateString()}
                      </Badge>
                    </label>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dietaryNeeds">Dietary Needs</Label>
              <Input id="dietaryNeeds" name="dietaryNeeds" placeholder="e.g., Gluten-free" />
            </div>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="isVegetarian" className="rounded border-input" />
                <span className="text-sm">Vegetarian</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="plusOneAllowed" className="rounded border-input" />
                <span className="text-sm">Plus One Allowed</span>
              </label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                name="notes"
                rows={2}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit">Add Guest</Button>
              <Button type="button" variant="outline" onClick={() => window.history.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
