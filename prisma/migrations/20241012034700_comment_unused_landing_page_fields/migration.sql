/*
  Warnings:

  - You are about to drop the column `campaignId` on the `LandingPage` table. All the data in the column will be lost.
  - You are about to drop the column `deletedAt` on the `LandingPage` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `LandingPage` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `LandingPage` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "LandingPage" DROP CONSTRAINT "LandingPage_campaignId_fkey";

-- DropForeignKey
ALTER TABLE "LandingPage" DROP CONSTRAINT "LandingPage_userId_fkey";

-- DropForeignKey
ALTER TABLE "LandingPageVariant" DROP CONSTRAINT "LandingPageVariant_landingPageId_fkey";

-- AlterTable
ALTER TABLE "LandingPage" DROP COLUMN "campaignId",
DROP COLUMN "deletedAt",
DROP COLUMN "status",
DROP COLUMN "userId",
ALTER COLUMN "name" SET DEFAULT 'whoop';
