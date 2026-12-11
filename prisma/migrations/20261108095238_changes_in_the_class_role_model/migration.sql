/*
  Warnings:

  - You are about to drop the `Permission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ClassToPermission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_PermissionToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "GlobalRoles" AS ENUM ('admin', 'user');

-- DropForeignKey
ALTER TABLE "_ClassToPermission" DROP CONSTRAINT "_ClassToPermission_A_fkey";

-- DropForeignKey
ALTER TABLE "_ClassToPermission" DROP CONSTRAINT "_ClassToPermission_B_fkey";

-- DropForeignKey
ALTER TABLE "_PermissionToUser" DROP CONSTRAINT "_PermissionToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_PermissionToUser" DROP CONSTRAINT "_PermissionToUser_B_fkey";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "role" "GlobalRoles" NOT NULL DEFAULT 'user';

-- DropTable
DROP TABLE "Permission";

-- DropTable
DROP TABLE "_ClassToPermission";

-- DropTable
DROP TABLE "_PermissionToUser";

-- CreateTable
CREATE TABLE "class_permission" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "class_permission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "class_role" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "classId" TEXT,

    CONSTRAINT "class_role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ClassToClassPermission" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassToClassPermission_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ClassPermissionToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassPermissionToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ClassPermissionToClassRole" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassPermissionToClassRole_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ClassRoleToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassRoleToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "class_permission_name_key" ON "class_permission"("name");

-- CreateIndex
CREATE UNIQUE INDEX "class_role_name_classId_key" ON "class_role"("name", "classId");

-- CreateIndex
CREATE INDEX "_ClassToClassPermission_B_index" ON "_ClassToClassPermission"("B");

-- CreateIndex
CREATE INDEX "_ClassPermissionToUser_B_index" ON "_ClassPermissionToUser"("B");

-- CreateIndex
CREATE INDEX "_ClassPermissionToClassRole_B_index" ON "_ClassPermissionToClassRole"("B");

-- CreateIndex
CREATE INDEX "_ClassRoleToUser_B_index" ON "_ClassRoleToUser"("B");

-- AddForeignKey
ALTER TABLE "class_role" ADD CONSTRAINT "class_role_classId_fkey" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassPermission" ADD CONSTRAINT "_ClassToClassPermission_A_fkey" FOREIGN KEY ("A") REFERENCES "class"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassToClassPermission" ADD CONSTRAINT "_ClassToClassPermission_B_fkey" FOREIGN KEY ("B") REFERENCES "class_permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassPermissionToUser" ADD CONSTRAINT "_ClassPermissionToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "class_permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassPermissionToUser" ADD CONSTRAINT "_ClassPermissionToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassPermissionToClassRole" ADD CONSTRAINT "_ClassPermissionToClassRole_A_fkey" FOREIGN KEY ("A") REFERENCES "class_permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassPermissionToClassRole" ADD CONSTRAINT "_ClassPermissionToClassRole_B_fkey" FOREIGN KEY ("B") REFERENCES "class_role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassRoleToUser" ADD CONSTRAINT "_ClassRoleToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "class_role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassRoleToUser" ADD CONSTRAINT "_ClassRoleToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
