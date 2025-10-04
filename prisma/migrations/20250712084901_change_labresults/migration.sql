/*
  Warnings:

  - You are about to drop the column `results` on the `LabResult` table. All the data in the column will be lost.
  - Added the required column `date` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `notes` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orderedBy` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `range` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `test` to the `LabResult` table without a default value. This is not possible if the table is not empty.
  - Added the required column `value` to the `LabResult` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "LabResult" DROP COLUMN "results",
ADD COLUMN     "date" TEXT NOT NULL,
ADD COLUMN     "notes" TEXT NOT NULL,
ADD COLUMN     "orderedBy" TEXT NOT NULL,
ADD COLUMN     "range" TEXT NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL,
ADD COLUMN     "test" TEXT NOT NULL,
ADD COLUMN     "value" TEXT NOT NULL;
