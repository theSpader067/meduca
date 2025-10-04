-- AlterTable
ALTER TABLE "LabResult" ALTER COLUMN "notes" DROP NOT NULL,
ALTER COLUMN "range" DROP NOT NULL,
ALTER COLUMN "value" DROP NOT NULL;

-- CreateTable
CREATE TABLE "UnitLabTest" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "labResultId" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "range" TEXT NOT NULL,
    "notes" TEXT NOT NULL,

    CONSTRAINT "UnitLabTest_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UnitLabTest" ADD CONSTRAINT "UnitLabTest_labResultId_fkey" FOREIGN KEY ("labResultId") REFERENCES "LabResult"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
