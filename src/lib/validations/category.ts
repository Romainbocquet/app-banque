import { z } from "zod";

export const lineItemSchema = z.object({
  label: z.string().trim().min(2).max(80),
  amount: z.coerce.number().positive(),
  icon: z.string().trim().min(1).max(40),
});

export const spendingGroupSchema = z.object({
  label: z.string().trim().min(2).max(80),
  plannedAmount: z.coerce.number().positive(),
  icon: z.string().trim().min(1).max(40),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export const profileSchema = z.object({
  firstName: z.string().trim().max(80).optional(),
  lastName: z.string().trim().max(80).optional(),
  imageUrl: z.string().trim().url().optional().or(z.literal("")),
});
