/*
  Warnings:

  - The `content` column on the `LandingPage` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `siteId` to the `LandingPage` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "LandingPage" ADD COLUMN     "siteId" INTEGER NOT NULL,
ADD COLUMN     "utmParams" TEXT,
DROP COLUMN "content",
ADD COLUMN     "content" JSONB;
