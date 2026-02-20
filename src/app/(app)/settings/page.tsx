import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CULTURAL_GROUP_LABELS } from "@/lib/constants";

export default async function SettingsPage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.weddingMember.findFirst({
    where: { userId: session.user.id, isActive: true },
    include: {
      wedding: {
        include: { culturalProfile: true },
      },
    },
  });

  if (!membership) redirect("/onboarding");

  const wedding = membership.wedding;
  const profile = wedding.culturalProfile;

  return (
    <div>
      <PageHeader title="Settings" description="Manage your wedding settings" />

      <div className="space-y-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Wedding Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Wedding Name
              </label>
              <p className="mt-1">{wedding.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Bride
                </label>
                <p className="mt-1">
                  {wedding.brideFirstName} {wedding.brideLastName}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Groom
                </label>
                <p className="mt-1">
                  {wedding.groomFirstName} {wedding.groomLastName}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cultural Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile ? (
              <>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Primary Culture
                  </label>
                  <p className="mt-1">
                    {CULTURAL_GROUP_LABELS[profile.primaryCulture] ||
                      profile.primaryCulture}
                  </p>
                </div>
                {profile.secondaryCulture && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Secondary Culture
                    </label>
                    <p className="mt-1">
                      {CULTURAL_GROUP_LABELS[profile.secondaryCulture] ||
                        profile.secondaryCulture}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-muted-foreground">No cultural profile set</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Name
              </label>
              <p className="mt-1">{session.user?.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Email
              </label>
              <p className="mt-1">{session.user?.email}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
