-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "allergies" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "emergencyContact" JSONB NOT NULL DEFAULT '{"name": "", "relationship": "", "phone": ""}';
