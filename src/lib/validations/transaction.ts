import { z } from "zod";

export const transactionSchema = z.object({
  amount: z.coerce.number().positive(),
  date: z.coerce.date(),
  categoryId: z.string().min(1),
  description: z.string().trim().max(160).optional(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
