/*
  Warnings:

  - You are about to drop the column `classId` on the `Permission` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_classId_fkey";

-- AlterTable
ALTER TABLE "Permission" DROP COLUMN "classId";

-- CreateTable
CREATE TABLE "_ClassToPermission" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassToPermission_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ClassToPermission_B_index" ON "_ClassToPermission"("B");

-- AddForeignKey
ALTER TABLE "_ClassToPermission" ADD CONSTRAINT "_ClassToPermission_A_fkey" FOREIGN KEY ("A") REFERENCES "class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToPermission" ADD CONSTRAINT "_ClassToPermission_B_fkey" FOREIGN KEY ("B") REFERENCES "Permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
