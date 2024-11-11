/*
  Warnings:

  - The primary key for the `LandingPageVariant` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `landingPageVariantId` on the `LandingPageVariant` table. All the data in the column will be lost.
  - You are about to drop the column `urlParams` on the `LandingPageVariant` table. All the data in the column will be lost.
  - You are about to drop the `DynamicPageVariant` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "DynamicPageVariant" DROP CONSTRAINT "DynamicPageVariant_landingPageVariantId_fkey";

-- DropForeignKey
ALTER TABLE "FormSubmission" DROP CONSTRAINT "FormSubmission_landingPageVariantId_fkey";

-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_lpVariantId_fkey";

-- AlterTable
ALTER TABLE "LandingPageVariant" DROP CONSTRAINT "LandingPageVariant_pkey",
DROP COLUMN "landingPageVariantId",
DROP COLUMN "urlParams",
ADD COLUMN     "aiContentJson" JSONB,
ADD COLUMN     "aiEnhanced" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "id" TEXT NOT NULL DEFAULT 'e64ca8b5-9a28-4573-a5fa-77c661bc1234',
ADD COLUMN     "utmParams" JSONB,
ADD CONSTRAINT "LandingPageVariant_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "DynamicPageVariant";

-- CreateIndex
CREATE INDEX "LandingPageVariant_landingPageId_idx" ON "LandingPageVariant"("landingPageId");

-- AddForeignKey
ALTER TABLE "LandingPageVariant" ADD CONSTRAINT "LandingPageVariant_landingPageId_fkey" FOREIGN KEY ("landingPageId") REFERENCES "LandingPage"("landingPageId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_lpVariantId_fkey" FOREIGN KEY ("lpVariantId") REFERENCES "LandingPageVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FormSubmission" ADD CONSTRAINT "FormSubmission_landingPageVariantId_fkey" FOREIGN KEY ("landingPageVariantId") REFERENCES "LandingPageVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
