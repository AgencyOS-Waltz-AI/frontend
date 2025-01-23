/*
  Warnings:

  - Made the column `typeOf` on table `FormSubmission` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "FormSubmission" ALTER COLUMN "typeOf" SET NOT NULL;
