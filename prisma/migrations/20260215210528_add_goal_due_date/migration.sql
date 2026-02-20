-- AlterTable
ALTER TABLE "goals" ADD COLUMN     "dueDate" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "goals_dueDate_idx" ON "goals"("dueDate");
