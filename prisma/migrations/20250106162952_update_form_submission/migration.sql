/*
  Warnings:

  - You are about to drop the column `landingPageVariantId` on the `FormSubmission` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[landingPageId,pageId,sectionId,userEmail,typeOf]` on the table `FormSubmission` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `landingPageId` to the `FormSubmission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `typeOf` to the `FormSubmission` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "FormSubmission" DROP COLUMN "landingPageVariantId",
ADD COLUMN     "landingPageId" TEXT NOT NULL,
ADD COLUMN     "typeOf" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "FormSubmission_landingPageId_pageId_sectionId_userEmail_typ_key" ON "FormSubmission"("landingPageId", "pageId", "sectionId", "userEmail", "typeOf");
