-- AlterTable
ALTER TABLE "User" ADD COLUMN     "confirmOtp" TEXT,
ADD COLUMN     "isVerified" BOOLEAN NOT NULL DEFAULT false;
