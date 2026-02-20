-- AlterTable
ALTER TABLE "goals" ADD COLUMN     "assignedTo" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "subtasks" ADD COLUMN     "assignedTo" TEXT[] DEFAULT ARRAY[]::TEXT[];
