-- AlterTable
ALTER TABLE "Landing" ADD COLUMN     "userId" TEXT;

-- CreateIndex
CREATE INDEX "Landing_userId_idx" ON "Landing"("userId");

-- AddForeignKey
ALTER TABLE "Landing" ADD CONSTRAINT "Landing_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("userId") ON DELETE CASCADE ON UPDATE CASCADE;
