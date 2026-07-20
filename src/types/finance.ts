export type MonthlySummary = {
  income: number;
  fixedCharges: number;
  automaticSavings: number;
  availableBudget: number;
};

export type BudgetEnvelope = {
  categoryId: string;
  name: string;
  color: string;
  planned: number;
  spent: number;
  remaining: number;
};
