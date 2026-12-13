-- CreateTable
CREATE TABLE "_ClassCollectionToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ClassCollectionToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ClassCollectionToUser_B_index" ON "_ClassCollectionToUser"("B");

-- AddForeignKey
ALTER TABLE "_ClassCollectionToUser" ADD CONSTRAINT "_ClassCollectionToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "class_collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ClassCollectionToUser" ADD CONSTRAINT "_ClassCollectionToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
