export type MonthlySummary = {
  income: number;
  recurringExpenses: number;
  monthlyExpenses: number;
  remaining: number;
};

export type BudgetEnvelope = {
  groupId: string;
  label: string;
  color: string;
  planned: number;
  spent: number;
  remaining: number;
};
