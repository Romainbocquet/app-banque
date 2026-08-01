CREATE TYPE "TransactionType" AS ENUM ('EXPENSE', 'INCOME', 'TRANSFER');

ALTER TABLE "Transaction"
ADD COLUMN "type" "TransactionType" NOT NULL DEFAULT 'EXPENSE';

DROP INDEX "Budget_userId_month_idx";
DROP INDEX "Budget_userId_categoryId_month_key";

ALTER TABLE "Budget" RENAME COLUMN "month" TO "monthDate";
ALTER TABLE "Budget" RENAME COLUMN "planned" TO "plannedAmount";

ALTER TABLE "Budget" ADD COLUMN "month" INTEGER;
ALTER TABLE "Budget" ADD COLUMN "year" INTEGER;

UPDATE "Budget"
SET
  "month" = EXTRACT(MONTH FROM "monthDate")::INTEGER,
  "year" = EXTRACT(YEAR FROM "monthDate")::INTEGER;

ALTER TABLE "Budget" ALTER COLUMN "month" SET NOT NULL;
ALTER TABLE "Budget" ALTER COLUMN "year" SET NOT NULL;

ALTER TABLE "Budget" DROP COLUMN "monthDate";

CREATE INDEX "Budget_userId_month_year_idx" ON "Budget"("userId", "month", "year");
CREATE UNIQUE INDEX "Budget_userId_categoryId_month_year_key" ON "Budget"("userId", "categoryId", "month", "year");
