-- AlterTable
ALTER TABLE "subtasks" ADD COLUMN     "dueDate" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "subtasks_dueDate_idx" ON "subtasks"("dueDate");
