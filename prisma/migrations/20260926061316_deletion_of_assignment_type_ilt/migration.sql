/*
  Warnings:

  - The values [ilt] on the enum `AssignmentType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AssignmentType_new" AS ENUM ('performance_task', 'homework');
ALTER TABLE "public"."assignments" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "assignments" ALTER COLUMN "type" TYPE "AssignmentType_new" USING ("type"::text::"AssignmentType_new");
ALTER TYPE "AssignmentType" RENAME TO "AssignmentType_old";
ALTER TYPE "AssignmentType_new" RENAME TO "AssignmentType";
DROP TYPE "public"."AssignmentType_old";
ALTER TABLE "assignments" ALTER COLUMN "type" SET DEFAULT 'homework';
COMMIT;
