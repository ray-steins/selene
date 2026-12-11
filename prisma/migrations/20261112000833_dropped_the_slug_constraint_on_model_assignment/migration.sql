/*
  Warnings:

  - You are about to drop the column `slug` on the `assignments` table. All the data in the column will be lost.
  - Made the column `shortId` on table `assignments` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "assignments_slug_key";

-- AlterTable
ALTER TABLE "assignments" DROP COLUMN "slug",
ALTER COLUMN "shortId" SET NOT NULL;
