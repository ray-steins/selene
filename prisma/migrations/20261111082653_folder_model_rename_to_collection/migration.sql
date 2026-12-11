/*
  Warnings:

  - You are about to drop the column `folderId` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the `_ClassToClassFolder` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `class_folder` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "CollectionType" AS ENUM ('global', 'class');

-- DropForeignKey
ALTER TABLE "_ClassToClassFolder" DROP CONSTRAINT "_ClassToClassFolder_A_fkey";

-- DropForeignKey
ALTER TABLE "_ClassToClassFolder" DROP CONSTRAINT "_ClassToClassFolder_B_fkey";

-- DropForeignKey
ALTER TABLE "assignments" DROP CONSTRAINT "assignments_folderId_fkey";

-- DropForeignKey
ALTER TABLE "class_folder" DROP CONSTRAINT "class_folder_parentId_fkey";

-- AlterTable
ALTER TABLE "assignments" DROP COLUMN "folderId",
ADD COLUMN     "collectionId" TEXT;

-- DropTable
DROP TABLE "_ClassToClassFolder";

-- DropTable
DROP TABLE "class_folder";

-- DropEnum
DROP TYPE "FolderType";

-- CreateTable
CREATE TABLE "class_collection" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "path" TEXT NOT NULL DEFAULT '/',
    "name" TEXT NOT NULL,
    "type" "CollectionType" NOT NULL,
    "parentId" TEXT,

    CONSTRAINT "class_collection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ClassToClassCollection" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassToClassCollection_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "class_collection_path_key" ON "class_collection"("path");

-- CreateIndex
CREATE INDEX "_ClassToClassCollection_B_index" ON "_ClassToClassCollection"("B");

-- AddForeignKey
ALTER TABLE "class_collection" ADD CONSTRAINT "class_collection_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "class_collection"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignments" ADD CONSTRAINT "assignments_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "class_collection"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassCollection" ADD CONSTRAINT "_ClassToClassCollection_A_fkey" FOREIGN KEY ("A") REFERENCES "class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassCollection" ADD CONSTRAINT "_ClassToClassCollection_B_fkey" FOREIGN KEY ("B") REFERENCES "class_collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;
