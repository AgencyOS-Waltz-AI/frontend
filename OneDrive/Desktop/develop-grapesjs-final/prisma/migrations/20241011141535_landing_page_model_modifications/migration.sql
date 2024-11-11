-- DropForeignKey
ALTER TABLE "LandingPage" DROP CONSTRAINT "LandingPage_userId_fkey";

-- AlterTable
ALTER TABLE "LandingPage" ALTER COLUMN "userId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "LandingPage" ADD CONSTRAINT "LandingPage_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("userId") ON DELETE SET NULL ON UPDATE CASCADE;
