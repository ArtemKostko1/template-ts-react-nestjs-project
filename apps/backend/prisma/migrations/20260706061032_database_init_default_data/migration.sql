/*
  Warnings:

  - You are about to drop the column `departmant_id` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `departments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `regions` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `departments` DROP FOREIGN KEY `departments_region_id_fkey`;

-- DropForeignKey
ALTER TABLE `users` DROP FOREIGN KEY `users_departmant_id_fkey`;

-- DropIndex
DROP INDEX `users_departmant_id_fkey` ON `users`;

-- AlterTable
ALTER TABLE `users` DROP COLUMN `departmant_id`;

-- DropTable
DROP TABLE `departments`;

-- DropTable
DROP TABLE `regions`;
