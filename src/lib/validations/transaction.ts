import { z } from "zod";

export const expenseSchema = z.object({
  label: z.string().trim().min(2).max(120),
  amount: z.coerce.number().positive(),
  date: z.coerce.date(),
  spendingGroupId: z.string().optional(),
});
