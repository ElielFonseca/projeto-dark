-- AlterTable
ALTER TABLE "Operation" ADD COLUMN     "xpCompletedAwarded" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "xpInProgressAwarded" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "xp" INTEGER NOT NULL DEFAULT 0;
