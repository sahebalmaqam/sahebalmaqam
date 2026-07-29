-- AlterTable: Add tokenVersion to User table for JWT invalidation support
ALTER TABLE "User" ADD COLUMN "tokenVersion" INTEGER NOT NULL DEFAULT 0;
