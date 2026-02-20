import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ROLE_LABELS, PERMISSION_LABELS } from "@/lib/constants";

export default async function FamilyPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
  });

  if (!membership) redirect("/onboarding");

  const members = await prisma.weddingMember.findMany({
    where: { weddingId: membership.weddingId, isActive: true },
    include: {
      user: { select: { name: true, email: true, image: true } },
    },
    orderBy: { joinedAt: "asc" },
  });

  const canInvite =
    membership.permission === "OWNER" || membership.permission === "ADMIN";

  return (
    <div>
      <PageHeader
        title="Family & Team"
        description="People helping plan your wedding"
        action={canInvite ? { label: "Invite", href: "/family/invite" } : undefined}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => {
          const initials =
            member.user.name
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2) ?? "?";

          return (
            <Card key={member.id}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{member.user.name}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {member.user.email}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Badge variant="secondary">
                    {ROLE_LABELS[member.role] || member.role}
                  </Badge>
                  <Badge variant="outline">
                    {PERMISSION_LABELS[member.permission] || member.permission}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
