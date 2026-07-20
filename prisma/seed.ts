import "dotenv/config";

import { prisma } from "../src/lib/prisma";

const userId = "seed-user-mon-budget";
const month = new Date("2026-07-01T00:00:00.000Z");

async function main() {
  await prisma.user.upsert({
    where: { id: userId },
    update: { email: "demo@mon-budget.local" },
    create: {
      id: userId,
      email: "demo@mon-budget.local",
    },
  });

  const categories = [
    ["Salaire", "REVENU", 2300, "#176B5B"],
    ["Credit immobilier", "FIXE", 714, "#8A4FFF"],
    ["Telephone Internet", "FIXE", 35, "#2F80ED"],
    ["Electricite", "FIXE", 60, "#F2994A"],
    ["Copropriete", "FIXE", 83, "#9B51E0"],
    ["Velib", "FIXE", 20, "#27AE60"],
    ["Transport", "FIXE", 45, "#56CCF2"],
    ["Courses", "VARIABLE", 350, "#EB5757"],
    ["Restaurants", "VARIABLE", 250, "#F2C94C"],
    ["Sorties", "VARIABLE", 120, "#BB6BD9"],
    ["Loisirs", "VARIABLE", 100, "#219653"],
    ["Shopping", "VARIABLE", 150, "#F06449"],
    ["Assurance vie", "EPARGNE", 300, "#0E7C7B"],
    ["PEL", "EPARGNE", 50, "#3D5A80"],
    ["Vacances", "PROJET", 100, "#F0B429"],
    ["Travaux", "PROJET", 100, "#6C757D"],
    ["Gros achats", "PROJET", 100, "#264653"],
  ] as const;

  for (const [name, type, monthlyBudget, color] of categories) {
    const category = await prisma.category.upsert({
      where: {
        id: `${userId}-${name.toLowerCase().replaceAll(" ", "-")}`,
      },
      update: { name, type, monthlyBudget, color },
      create: {
        id: `${userId}-${name.toLowerCase().replaceAll(" ", "-")}`,
        userId,
        name,
        type,
        monthlyBudget,
        color,
      },
    });

    if (type !== "REVENU") {
      await prisma.budget.upsert({
        where: {
          userId_categoryId_month: {
            userId,
            categoryId: category.id,
            month,
          },
        },
        update: { planned: monthlyBudget },
        create: {
          userId,
          categoryId: category.id,
          month,
          planned: monthlyBudget,
        },
      });
    }
  }

  await prisma.asset.createMany({
    data: [
      {
        userId,
        name: "Appartement",
        type: "REAL_ESTATE",
        currentValue: 280000,
        debtValue: 165000,
        monthlyContribution: 714,
      },
      {
        userId,
        name: "Assurance vie",
        type: "LIFE_INSURANCE",
        currentValue: 12500,
        monthlyContribution: 300,
      },
      {
        userId,
        name: "PEL",
        type: "PEL",
        currentValue: 4200,
        monthlyContribution: 50,
      },
      {
        userId,
        name: "Livret A",
        type: "SAVINGS_ACCOUNT",
        currentValue: 7800,
      },
    ],
    skipDuplicates: true,
  });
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
