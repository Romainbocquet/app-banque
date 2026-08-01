import { prisma } from "@/lib/prisma";

export async function getDashboardData(userId: string, date = new Date()) {
  const [incomes, recurringExpenses, groups, expenses] = await Promise.all([
    prisma.recurringIncome.findMany({ where: { userId }, orderBy: { createdAt: "asc" } }),
    prisma.recurringExpense.findMany({ where: { userId }, orderBy: { createdAt: "asc" } }),
    prisma.spendingGroup.findMany({ where: { userId }, orderBy: { createdAt: "asc" } }),
    prisma.expense.findMany({
      where: {
        userId,
        date: {
          gte: startOfMonth(date),
          lt: startOfNextMonth(date),
        },
      },
      include: { spendingGroup: true },
      orderBy: { date: "desc" },
    }),
  ]);

  const totalIncome = sumDecimal(incomes, "amount");
  const totalRecurringExpenses = sumDecimal(recurringExpenses, "amount");
  const totalPlannedGroups = sumDecimal(groups, "plannedAmount");
  const totalExpenses = sumDecimal(expenses, "amount");
  const availableAfterRecurring = totalIncome - totalRecurringExpenses;
  const remainingGlobal = availableAfterRecurring - totalExpenses;

  const groupProgress = groups.map((group) => {
    const spent = expenses
      .filter((expense) => expense.spendingGroupId === group.id)
      .reduce((sum, expense) => sum + expense.amount.toNumber(), 0);
    const planned = group.plannedAmount.toNumber();

    return {
      id: group.id,
      label: group.label,
      icon: group.icon,
      color: group.color,
      planned,
      spent,
      remaining: planned - spent,
      percentage: planned > 0 ? (spent / planned) * 100 : 0,
      isOver: spent > planned,
    };
  });

  const ungroupedExpenses = expenses
    .filter((expense) => !expense.spendingGroupId)
    .reduce((sum, expense) => sum + expense.amount.toNumber(), 0);

  return {
    incomes,
    recurringExpenses,
    groups,
    expenses,
    totalIncome,
    totalRecurringExpenses,
    totalPlannedGroups,
    totalExpenses,
    availableAfterRecurring,
    remainingGlobal,
    ungroupedExpenses,
    groupProgress,
  };
}

export async function getProfileData(userId: string) {
  return prisma.user.findUniqueOrThrow({ where: { id: userId } });
}

export async function getRecurringIncomes(userId: string) {
  return prisma.recurringIncome.findMany({ where: { userId }, orderBy: { createdAt: "asc" } });
}

export async function getRecurringExpenses(userId: string) {
  return prisma.recurringExpense.findMany({ where: { userId }, orderBy: { createdAt: "asc" } });
}

export async function getSpendingGroups(userId: string) {
  return prisma.spendingGroup.findMany({ where: { userId }, orderBy: { createdAt: "asc" } });
}

export async function getExpenses(userId: string, date = new Date()) {
  return prisma.expense.findMany({
    where: {
      userId,
      date: {
        gte: startOfMonth(date),
        lt: startOfNextMonth(date),
      },
    },
    include: { spendingGroup: true },
    orderBy: { date: "desc" },
  });
}

function sumDecimal<T extends { [K in Key]: { toNumber(): number } }, Key extends keyof T>(
  items: T[],
  key: Key,
) {
  return items.reduce((sum, item) => sum + item[key].toNumber(), 0);
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfNextMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}
