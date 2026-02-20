import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GUEST_SIDE_LABELS } from "@/lib/constants";

export default async function GuestsPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  const guests = await prisma.guest.findMany({
    where: { weddingId: membership.weddingId },
    orderBy: { lastName: "asc" },
    include: {
      eventGuests: {
        include: { event: { select: { name: true, type: true } } },
      },
    },
  });

  const brideGuests = guests.filter((g) => g.side === "BRIDE").length;
  const groomGuests = guests.filter((g) => g.side === "GROOM").length;

  return (
    <div>
      <PageHeader
        title="Guest List"
        description={`${guests.length} guests total`}
        action={{ label: "Add Guest", href: "/guests/new" }}
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="gradient-border-hover">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{guests.length}</div>
            <p className="text-sm text-muted-foreground">Total Guests</p>
          </CardContent>
        </Card>
        <Card className="gradient-border-hover">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{brideGuests}</div>
            <p className="text-sm text-muted-foreground">Bride&apos;s Side</p>
          </CardContent>
        </Card>
        <Card className="gradient-border-hover">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{groomGuests}</div>
            <p className="text-sm text-muted-foreground">Groom&apos;s Side</p>
          </CardContent>
        </Card>
      </div>

      {guests.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-2">No guests yet</p>
            <p className="text-sm text-muted-foreground">
              Start building your guest list by adding your first guest.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-medium text-sm">Name</th>
                    <th className="text-left p-4 font-medium text-sm">Side</th>
                    <th className="text-left p-4 font-medium text-sm">Contact</th>
                    <th className="text-left p-4 font-medium text-sm">Events</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map((guest) => (
                    <tr key={guest.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="p-4">
                        <div className="font-medium">
                          {guest.firstName} {guest.lastName}
                        </div>
                        {guest.household && (
                          <div className="text-xs text-muted-foreground">
                            {guest.household}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <Badge variant="outline">
                          {GUEST_SIDE_LABELS[guest.side]}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {guest.email || guest.phone || "No contact info"}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1 flex-wrap">
                          {guest.eventGuests.map((eg) => (
                            <Badge key={eg.id} variant="secondary" className="text-xs">
                              {eg.event.name}
                            </Badge>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
