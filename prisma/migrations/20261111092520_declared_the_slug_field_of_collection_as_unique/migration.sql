/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `class_collection` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "class_collection_slug_key" ON "class_collection"("slug");
