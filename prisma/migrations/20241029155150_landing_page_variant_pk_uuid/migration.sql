/*
  Warnings:

  - Made the column `utmParams` on table `LandingPageVariant` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "LandingPageVariant" ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "utmParams" SET NOT NULL;
