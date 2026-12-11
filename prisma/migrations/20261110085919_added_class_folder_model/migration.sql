-- CreateEnum
CREATE TYPE "FolderType" AS ENUM ('global', 'class');

-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "folderId" TEXT;

-- CreateTable
CREATE TABLE "class_folder" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "path" TEXT NOT NULL DEFAULT '/',
    "name" TEXT NOT NULL,
    "type" "FolderType" NOT NULL,
    "parentId" TEXT,

    CONSTRAINT "class_folder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ClassToClassFolder" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassToClassFolder_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "class_folder_path_key" ON "class_folder"("path");

-- CreateIndex
CREATE INDEX "_ClassToClassFolder_B_index" ON "_ClassToClassFolder"("B");

-- AddForeignKey
ALTER TABLE "class_folder" ADD CONSTRAINT "class_folder_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "class_folder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignments" ADD CONSTRAINT "assignments_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "class_folder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassFolder" ADD CONSTRAINT "_ClassToClassFolder_A_fkey" FOREIGN KEY ("A") REFERENCES "class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassFolder" ADD CONSTRAINT "_ClassToClassFolder_B_fkey" FOREIGN KEY ("B") REFERENCES "class_folder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
