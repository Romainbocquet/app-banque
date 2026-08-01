import { Trash2 } from "lucide-react";

import { addExpense, deleteItem } from "@/app/actions/finance";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { getExpenses, getSpendingGroups } from "@/lib/services/finance-summary";
import { formatCurrency } from "@/lib/utils";

export default async function ExpensesPage() {
  const user = await requireCurrentUser();
  const [groups, expenses] = await Promise.all([
    getSpendingGroups(user.id),
    getExpenses(user.id),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Mes depenses</h1>
        <p className="mt-2 text-muted-foreground">
          Ajoute les depenses du mois, avec ou sans groupe.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une depense</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addExpense} className="grid gap-4 lg:grid-cols-[1fr_140px_160px_1fr_auto]">
            <div className="space-y-2">
              <Label htmlFor="label">Label</Label>
              <Input id="label" name="label" placeholder="Courses Lidl" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Montant</Label>
              <Input id="amount" min="0.01" name="amount" required step="0.01" type="number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" required type="date" defaultValue={new Date().toISOString().slice(0, 10)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="spendingGroupId">Groupe</Label>
              <select className="h-10 w-full rounded-md border border-border bg-white px-3 text-sm" id="spendingGroupId" name="spendingGroupId">
                <option value="">Aucun groupe</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.icon} {group.label}
                  </option>
                ))}
              </select>
            </div>
            <Button className="self-end" type="submit">Ajouter</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Historique du mois</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {expenses.map((expense) => (
            <div className="flex items-center justify-between gap-4 rounded-md bg-muted p-3" key={expense.id}>
              <div>
                <p className="font-medium">{expense.label}</p>
                <p className="text-sm text-muted-foreground">
                  {expense.date.toLocaleDateString("fr-FR")} · {expense.spendingGroup ? `${expense.spendingGroup.icon} ${expense.spendingGroup.label}` : "Aucun groupe"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">-{formatCurrency(expense.amount.toNumber())}</span>
                <form action={deleteItem}>
                  <input name="id" type="hidden" value={expense.id} />
                  <input name="model" type="hidden" value="expense" />
                  <Button className="size-9 bg-white px-0 text-foreground hover:bg-border" type="submit">
                    <Trash2 className="size-4" />
                  </Button>
                </form>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
