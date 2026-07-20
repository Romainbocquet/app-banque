import { z } from "zod";

export const assetSchema = z.object({
  name: z.string().trim().min(2).max(80),
  type: z.enum([
    "REAL_ESTATE",
    "LIFE_INSURANCE",
    "SAVINGS_ACCOUNT",
    "PEL",
    "BROKERAGE",
    "PEA",
    "CASH",
    "OTHER",
  ]),
  currentValue: z.coerce.number().min(0),
  debtValue: z.coerce.number().min(0).default(0),
  monthlyContribution: z.coerce.number().min(0).default(0),
});

export type AssetInput = z.infer<typeof assetSchema>;
