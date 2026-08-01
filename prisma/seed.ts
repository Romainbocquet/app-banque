import "dotenv/config";

import { prisma } from "../src/lib/prisma";

const userId = "seed-user-mon-budget";

async function main() {
  await prisma.user.upsert({
    where: { id: userId },
    update: { email: "demo@mon-budget.local" },
    create: {
      id: userId,
      email: "demo@mon-budget.local",
      firstName: "Demo",
      lastName: "Budget",
    },
  });

  const incomes = [
    ["💼", "Revenu CDI", 2300],
    ["🏠", "Loyer Bagneux", 400],
  ] as const;

  for (const [icon, label, amount] of incomes) {
    const exists = await prisma.recurringIncome.findFirst({
      where: { userId, label },
    });

    if (!exists) {
      await prisma.recurringIncome.create({
        data: { userId, icon, label, amount },
      });
    }
  }

  const charges = [
    ["🏡", "Loyer", 714],
    ["📱", "Internet", 35],
    ["⚡", "Electricite", 60],
    ["🚇", "Transport", 45],
    ["💰", "Epargne", 350],
  ] as const;

  for (const [icon, label, amount] of charges) {
    const exists = await prisma.recurringExpense.findFirst({
      where: { userId, label },
    });

    if (!exists) {
      await prisma.recurringExpense.create({
        data: { userId, icon, label, amount },
      });
    }
  }

  const groups = [
    ["🍽️", "Nourriture", 300, "#176B5B"],
    ["✈️", "Vacances", 150, "#2F80ED"],
    ["🎮", "Activite et loisir", 120, "#F0B429"],
    ["🍸", "Sorties", 180, "#EB5757"],
  ] as const;

  for (const [icon, label, plannedAmount, color] of groups) {
    const exists = await prisma.spendingGroup.findFirst({
      where: { userId, label },
    });

    if (!exists) {
      await prisma.spendingGroup.create({
        data: { userId, icon, label, plannedAmount, color },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
