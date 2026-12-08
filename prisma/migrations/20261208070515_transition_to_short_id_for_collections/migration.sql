/*
  Warnings:

  - You are about to drop the column `slug` on the `class_collection` table. All the data in the column will be lost.
  - Made the column `shortId` on table `class_collection` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "class_collection_slug_key";

-- AlterTable
ALTER TABLE "class_collection" DROP COLUMN "slug",
ALTER COLUMN "shortId" SET NOT NULL;
