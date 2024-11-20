-- AlterTable
ALTER TABLE "LandingPage" ADD COLUMN     "aiContentJson" JSONB DEFAULT '{}',
ADD COLUMN     "aiEnhanced" BOOLEAN DEFAULT false;
