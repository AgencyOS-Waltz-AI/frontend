/*
  Warnings:

  - Made the column `industry` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `numOfEmployees` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `companyName` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "industry" SET NOT NULL,
ALTER COLUMN "numOfEmployees" SET NOT NULL,
ALTER COLUMN "firstName" DROP NOT NULL,
ALTER COLUMN "lastName" DROP NOT NULL,
ALTER COLUMN "companyName" SET NOT NULL;
