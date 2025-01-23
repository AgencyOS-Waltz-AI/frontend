-- AlterTable
ALTER TABLE "LandingPage" ADD COLUMN     "allocatedDomain" TEXT,
ADD COLUMN     "allocatedDomainPublishedAt" TIMESTAMP(3),
ADD COLUMN     "userDomainPublishedAt" TIMESTAMP(3);
