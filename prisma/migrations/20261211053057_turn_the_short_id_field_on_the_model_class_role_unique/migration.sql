/*
  Warnings:

  - A unique constraint covering the columns `[shortId]` on the table `class_role` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "class_role" ALTER COLUMN "shortId" DROP DEFAULT;

-- CreateIndex
CREATE UNIQUE INDEX "class_role_shortId_key" ON "class_role"("shortId");
