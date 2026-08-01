"use server";

import { revalidatePath } from "next/cache";

import { requireCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/prisma";
import {
  lineItemSchema,
  profileSchema,
  spendingGroupSchema,
} from "@/lib/validations/category";
import { expenseSchema } from "@/lib/validations/transaction";

export async function updateProfile(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = profileSchema.safeParse({
    firstName: formData.get("firstName") || undefined,
    lastName: formData.get("lastName") || undefined,
    imageUrl: formData.get("imageUrl") || "",
  });

  if (!parsed.success) {
    throw new Error("Profil invalide.");
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      imageUrl: parsed.data.imageUrl || null,
    },
  });

  revalidatePath("/profile");
  revalidatePath("/dashboard");
}

export async function addRecurringIncome(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = lineItemSchema.safeParse({
    label: formData.get("label"),
    amount: formData.get("amount"),
    icon: formData.get("icon"),
  });

  if (!parsed.success) {
    throw new Error("Revenu invalide.");
  }

  await prisma.recurringIncome.create({
    data: { userId: user.id, ...parsed.data },
  });

  revalidatePath("/revenus");
  revalidatePath("/dashboard");
}

export async function updateRecurringIncome(formData: FormData) {
  const user = await requireCurrentUser();
  const id = String(formData.get("id") ?? "");
  const parsed = lineItemSchema.safeParse({
    label: formData.get("label"),
    amount: formData.get("amount"),
    icon: formData.get("icon"),
  });

  if (!id || !parsed.success) {
    throw new Error("Revenu invalide.");
  }

  await prisma.recurringIncome.updateMany({
    where: {
      id,
      userId: user.id,
    },
    data: parsed.data,
  });

  revalidatePath("/revenus");
  revalidatePath("/dashboard");
}

export async function addRecurringExpense(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = lineItemSchema.safeParse({
    label: formData.get("label"),
    amount: formData.get("amount"),
    icon: formData.get("icon"),
  });

  if (!parsed.success) {
    throw new Error("Charge invalide.");
  }

  await prisma.recurringExpense.create({
    data: { userId: user.id, ...parsed.data },
  });

  revalidatePath("/charges");
  revalidatePath("/dashboard");
}

export async function addSpendingGroup(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = spendingGroupSchema.safeParse({
    label: formData.get("label"),
    plannedAmount: formData.get("plannedAmount"),
    icon: formData.get("icon"),
    color: formData.get("color"),
  });

  if (!parsed.success) {
    throw new Error("Groupe invalide.");
  }

  await prisma.spendingGroup.create({
    data: { userId: user.id, ...parsed.data },
  });

  revalidatePath("/groupes");
  revalidatePath("/expenses");
  revalidatePath("/dashboard");
}

export async function addExpense(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = expenseSchema.safeParse({
    label: formData.get("label"),
    amount: formData.get("amount"),
    date: formData.get("date"),
    spendingGroupId: formData.get("spendingGroupId") || undefined,
  });

  if (!parsed.success) {
    throw new Error("Depense invalide.");
  }

  if (parsed.data.spendingGroupId) {
    const group = await prisma.spendingGroup.findFirst({
      where: { id: parsed.data.spendingGroupId, userId: user.id },
    });

    if (!group) {
      throw new Error("Groupe introuvable.");
    }
  }

  await prisma.expense.create({
    data: {
      userId: user.id,
      label: parsed.data.label,
      amount: parsed.data.amount,
      date: parsed.data.date,
      spendingGroupId: parsed.data.spendingGroupId,
    },
  });

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
}

export async function deleteItem(formData: FormData) {
  const user = await requireCurrentUser();
  const id = String(formData.get("id") ?? "");
  const model = String(formData.get("model") ?? "");

  if (!id) {
    throw new Error("Element introuvable.");
  }

  if (model === "income") {
    await prisma.recurringIncome.deleteMany({ where: { id, userId: user.id } });
    revalidatePath("/revenus");
  }

  if (model === "recurringExpense") {
    await prisma.recurringExpense.deleteMany({ where: { id, userId: user.id } });
    revalidatePath("/charges");
  }

  if (model === "group") {
    await prisma.spendingGroup.deleteMany({ where: { id, userId: user.id } });
    revalidatePath("/groupes");
  }

  if (model === "expense") {
    await prisma.expense.deleteMany({ where: { id, userId: user.id } });
    revalidatePath("/expenses");
  }

  revalidatePath("/dashboard");
}
