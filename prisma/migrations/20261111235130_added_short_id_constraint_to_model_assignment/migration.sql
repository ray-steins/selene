/*
  Warnings:

  - A unique constraint covering the columns `[shortId]` on the table `assignments` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "shortId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "assignments_shortId_key" ON "assignments"("shortId");
