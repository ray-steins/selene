/*
  Warnings:

  - The values [pastdue] on the enum `AssignmentStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- CreateEnum
CREATE TYPE "AssignmentType" AS ENUM ('performance_task', 'homework', 'ilt');

-- AlterEnum
BEGIN;
CREATE TYPE "AssignmentStatus_new" AS ENUM ('pending', 'past_due', 'completed');
ALTER TABLE "public"."assignments" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "assignments" ALTER COLUMN "status" TYPE "AssignmentStatus_new" USING ("status"::text::"AssignmentStatus_new");
ALTER TYPE "AssignmentStatus" RENAME TO "AssignmentStatus_old";
ALTER TYPE "AssignmentStatus_new" RENAME TO "AssignmentStatus";
DROP TYPE "public"."AssignmentStatus_old";
ALTER TABLE "assignments" ALTER COLUMN "status" SET DEFAULT 'pending';
COMMIT;

-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "type" "AssignmentType" NOT NULL DEFAULT 'homework';
