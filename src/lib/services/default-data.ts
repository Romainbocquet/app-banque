import { prisma } from "@/lib/prisma";

const defaultGroups = [
  ["Nourriture", 300, "🍽️", "#176B5B"],
  ["Vacances", 150, "✈️", "#2F80ED"],
  ["Activite et loisir", 120, "🎮", "#F0B429"],
  ["Sorties", 180, "🍸", "#EB5757"],
] as const;

export async function ensureDefaultFinanceData(userId: string) {
  const groupCount = await prisma.spendingGroup.count({
    where: { userId },
  });

  if (groupCount > 0) {
    return;
  }

  await prisma.spendingGroup.createMany({
    data: defaultGroups.map(([label, plannedAmount, icon, color]) => ({
      userId,
      label,
      plannedAmount,
      icon,
      color,
    })),
  });
}
