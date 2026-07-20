import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  type: z.enum(["FIXE", "VARIABLE", "EPARGNE", "PROJET", "REVENU"]),
  monthlyBudget: z.coerce.number().min(0),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export type CategoryInput = z.infer<typeof categorySchema>;
