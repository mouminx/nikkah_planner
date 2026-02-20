-- AlterTable
ALTER TABLE "events" ADD COLUMN     "assignedTo" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "leadFamily" "GuestSide" DEFAULT 'MUTUAL',
ADD COLUMN     "linkedGoalId" TEXT;

-- AlterTable
ALTER TABLE "goals" ADD COLUMN     "isEventChecklist" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "events_linkedGoalId_key" ON "events"("linkedGoalId");

-- AddForeignKey
ALTER TABLE "events" ADD CONSTRAINT "events_linkedGoalId_fkey" FOREIGN KEY ("linkedGoalId") REFERENCES "goals"("id") ON DELETE SET NULL ON UPDATE CASCADE;
