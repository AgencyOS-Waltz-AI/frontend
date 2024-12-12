/*
  Warnings:

  - Changed the type of `conversionGoal` on the `Page` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Landing" ADD COLUMN     "domain" TEXT;

-- AlterTable
ALTER TABLE "Page" DROP COLUMN "conversionGoal",
ADD COLUMN     "conversionGoal" INTEGER NOT NULL,
ALTER COLUMN "funnelId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "_TagToTicket" ADD CONSTRAINT "_TagToTicket_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_TagToTicket_AB_unique";
