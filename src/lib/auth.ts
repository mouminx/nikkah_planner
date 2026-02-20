import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function getSession() {
  return getServerSession(authOptions);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
    },
  });

  return user;
}

export async function requireAuth() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
}

export async function getUserWeddings(userId: string) {
  return prisma.weddingMember.findMany({
    where: { userId, isActive: true },
    include: {
      wedding: true,
    },
    orderBy: { joinedAt: "desc" },
  });
}

export async function getUserPermission(userId: string, weddingId: string) {
  const member = await prisma.weddingMember.findUnique({
    where: {
      weddingId_userId: { weddingId, userId },
    },
    select: { permission: true },
  });

  if (!member) throw new Error("Not a member of this wedding");
  return member.permission;
}
