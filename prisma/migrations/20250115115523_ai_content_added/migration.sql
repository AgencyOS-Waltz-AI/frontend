-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "aiContentJson" JSONB DEFAULT '{}',
ADD COLUMN     "aiEnhanced" BOOLEAN DEFAULT false,
ALTER COLUMN "contentJson" DROP NOT NULL;
