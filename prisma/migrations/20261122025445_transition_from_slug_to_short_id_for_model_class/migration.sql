/*
  Warnings:

  - You are about to drop the column `slug` on the `class` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[shortId]` on the table `class` will be added. If there are existing duplicate values, this will fail.
  - Made the column `shortId` on table `class` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "class_slug_key";

-- AlterTable
ALTER TABLE "class" DROP COLUMN "slug",
ALTER COLUMN "shortId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "class_shortId_key" ON "class"("shortId");
