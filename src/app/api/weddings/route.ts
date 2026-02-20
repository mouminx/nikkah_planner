import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { prisma } from "@/lib/prisma";
import { getTemplateForCulture } from "@/data/cultural-traditions";
import { defaultMilestones } from "@/data/default-milestones";
import { CulturalGroup, UserRole } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      brideFirstName,
      brideLastName,
      groomFirstName,
      groomLastName,
      weddingDate,
      primaryCulture,
      secondaryCulture,
      userRole,
    } = body;

    if (!brideFirstName || !groomFirstName || !primaryCulture) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const weddingName = `${brideFirstName} & ${groomFirstName}'s Wedding`;
    const parsedDate = weddingDate ? new Date(weddingDate) : null;

    // Create wedding with cultural profile, events from template, and milestones
    const wedding = await prisma.$transaction(async (tx) => {
      // 1. Create the wedding
      const newWedding = await tx.wedding.create({
        data: {
          name: weddingName,
          brideFirstName,
          brideLastName: brideLastName || "",
          groomFirstName,
          groomLastName: groomLastName || "",
          startDate: parsedDate,
          endDate: parsedDate,
        },
      });

      // 2. Add current user as a member
      const role = (userRole as UserRole) || "BRIDE";
      await tx.weddingMember.create({
        data: {
          weddingId: newWedding.id,
          userId: session.user.id,
          role,
          permission: "OWNER",
        },
      });

      // 3. Create cultural profile
      await tx.culturalProfile.create({
        data: {
          weddingId: newWedding.id,
          primaryCulture: primaryCulture as CulturalGroup,
          secondaryCulture: secondaryCulture
            ? (secondaryCulture as CulturalGroup)
            : null,
        },
      });

      // 4. Auto-generate events from cultural template
      const template = getTemplateForCulture(primaryCulture as CulturalGroup);
      if (template) {
        for (let i = 0; i < template.typicalEvents.length; i++) {
          const evt = template.typicalEvents[i];
          let eventDate = new Date();
          if (parsedDate) {
            eventDate = new Date(parsedDate);
            eventDate.setDate(eventDate.getDate() + evt.typicalDayOffset);
          }

          await tx.event.create({
            data: {
              weddingId: newWedding.id,
              name: evt.name,
              type: evt.type,
              description: evt.description,
              date: eventDate,
              sortOrder: i,
            },
          });
        }
      }

      // 5. Auto-generate milestones and tasks
      for (let i = 0; i < defaultMilestones.length; i++) {
        const ms = defaultMilestones[i];
        let dueDate: Date | null = null;
        if (parsedDate) {
          dueDate = new Date(parsedDate);
          dueDate.setMonth(dueDate.getMonth() - ms.monthsBefore);
        }

        const milestone = await tx.milestone.create({
          data: {
            weddingId: newWedding.id,
            title: ms.title,
            description: ms.description,
            dueDate,
            sortOrder: i,
            isFromTemplate: true,
          },
        });

        for (const task of ms.tasks) {
          await tx.task.create({
            data: {
              weddingId: newWedding.id,
              milestoneId: milestone.id,
              title: task.title,
              description: task.description || null,
              isFromTemplate: true,
              createdById: session.user.id,
            },
          });
        }
      }

      return newWedding;
    });

    return NextResponse.json({ wedding }, { status: 201 });
  } catch (error) {
    console.error("Wedding creation error:", error);
    return NextResponse.json(
      { error: "Failed to create wedding" },
      { status: 500 }
    );
  }
}
