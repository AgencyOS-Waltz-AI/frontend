/*
  Warnings:

  - You are about to drop the column `lpVariantId` on the `Page` table. All the data in the column will be lost.
  - You are about to drop the `LandingPageVariant` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `funnelId` to the `Page` table without a default value. This is not possible if the table is not empty.
  - Added the required column `landingPageId` to the `Page` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FormSubmission" DROP CONSTRAINT "FormSubmission_landingPageVariantId_fkey";

-- DropForeignKey
ALTER TABLE "LandingPageVariant" DROP CONSTRAINT "LandingPageVariant_landingPageId_fkey";

-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_lpVariantId_fkey";

-- AlterTable
ALTER TABLE "Page" DROP COLUMN "lpVariantId",
ADD COLUMN     "funnelId" INTEGER NOT NULL,
ADD COLUMN     "landingPageId" TEXT NOT NULL;

-- DropTable
DROP TABLE "LandingPageVariant";

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_landingPageId_fkey" FOREIGN KEY ("landingPageId") REFERENCES "LandingPage"("landingPageId") ON DELETE CASCADE ON UPDATE CASCADE;
