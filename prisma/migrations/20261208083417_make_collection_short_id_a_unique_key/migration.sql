/*
  Warnings:

  - A unique constraint covering the columns `[shortId]` on the table `class_collection` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "class_collection_shortId_key" ON "class_collection"("shortId");
