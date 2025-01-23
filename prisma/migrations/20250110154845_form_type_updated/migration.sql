-- CreateEnum
CREATE TYPE "FormType" AS ENUM ('Contact_Us');

-- DropIndex
DROP INDEX "FormSubmission_landingPageId_pageId_sectionId_userEmail_typ_key";

-- AlterTable
ALTER TABLE "FormSubmission" ALTER COLUMN "typeOf" DROP NOT NULL;
