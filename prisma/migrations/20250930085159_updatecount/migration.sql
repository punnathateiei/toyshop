/*
  Warnings:

  - You are about to drop the column `counst` on the `productoncart` table. All the data in the column will be lost.
  - You are about to drop the column `counst` on the `productonorder` table. All the data in the column will be lost.
  - Added the required column `count` to the `ProductOnCart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `count` to the `ProductOnOrder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `productoncart` DROP COLUMN `counst`,
    ADD COLUMN `count` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `productonorder` DROP COLUMN `counst`,
    ADD COLUMN `count` INTEGER NOT NULL;
