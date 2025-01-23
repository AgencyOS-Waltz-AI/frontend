/*
  Warnings:

  - The `typeOf` column on the `FormSubmission` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "FormSubmission" DROP COLUMN "typeOf",
ADD COLUMN     "typeOf" "FormType" DEFAULT 'Contact_Us';
