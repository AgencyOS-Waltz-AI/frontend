-- AlterTable
ALTER TABLE "LandingPageVariant" ALTER COLUMN "utmParams" DROP NOT NULL,
ALTER COLUMN "utmParams" SET DATA TYPE TEXT;
