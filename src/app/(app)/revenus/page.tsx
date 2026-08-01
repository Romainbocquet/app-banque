import { Save, Trash2 } from "lucide-react";

import {
  addRecurringIncome,
  deleteItem,
  updateRecurringIncome,
} from "@/app/actions/finance";
import { IconInput } from "@/components/finance/icon-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { getRecurringIncomes } from "@/lib/services/finance-summary";
import { formatCurrency } from "@/lib/utils";

export default async function RevenusPage() {
  const user = await requireCurrentUser();
  const incomes = await getRecurringIncomes(user.id);
  const total = incomes.reduce((sum, income) => sum + income.amount.toNumber(), 0);

  return (
    <LinePage
      title="Mes revenus recurrents"
      description="Ajoute toutes les lignes positives qui entrent chaque mois."
      action={addRecurringIncome}
      items={incomes.map((item) => ({
        id: item.id,
        label: item.label,
        amount: item.amount.toNumber(),
        icon: item.icon,
      }))}
      model="income"
      total={total}
    />
  );
}

function LinePage({
  title,
  description,
  action,
  items,
  model,
  total,
}: {
  title: string;
  description: string;
  action: (formData: FormData) => Promise<void>;
  items: Array<{ id: string; label: string; amount: number; icon: string }>;
  model: string;
  total: number;
}) {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une ligne</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={action} className="grid gap-4 sm:grid-cols-[80px_1fr_160px_auto]">
            <div className="space-y-2">
              <Label htmlFor="icon">Picto</Label>
              <IconInput id="icon" placeholder="💼" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="label">Label</Label>
              <Input id="label" name="label" placeholder="Revenu CDI" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Montant</Label>
              <Input id="amount" min="0.01" name="amount" required step="0.01" type="number" />
            </div>
            <Button className="self-end" type="submit">Ajouter</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Total : {formatCurrency(total)}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {items.map((item) => (
            <div
              className="grid gap-3 rounded-md bg-muted p-3 sm:grid-cols-[1fr_40px]"
              key={item.id}
            >
              <form
                action={updateRecurringIncome}
                className="grid gap-3 sm:grid-cols-[72px_1fr_140px_40px]"
              >
                <input name="id" type="hidden" value={item.id} />
                <IconInput
                  aria-label={`Picto ${item.label}`}
                  defaultValue={item.icon}
                  id={`icon-${item.id}`}
                  required
                />
                <Input
                  aria-label={`Label ${item.label}`}
                  defaultValue={item.label}
                  name="label"
                  required
                />
                <Input
                  aria-label={`Montant ${item.label}`}
                  defaultValue={item.amount}
                  min="0.01"
                  name="amount"
                  required
                  step="0.01"
                  type="number"
                />
                <Button
                  aria-label={`Enregistrer ${item.label}`}
                  className="size-10 px-0"
                  type="submit"
                >
                  <Save className="size-4" />
                </Button>
              </form>
              <DeleteButton id={item.id} model={model} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function DeleteButton({ id, model }: { id: string; model: string }) {
  return (
    <form action={deleteItem}>
      <input name="id" type="hidden" value={id} />
      <input name="model" type="hidden" value={model} />
      <Button
        className="size-10 bg-white px-0 text-foreground hover:bg-border"
        type="submit"
      >
        <Trash2 className="size-4" />
      </Button>
    </form>
  );
}
