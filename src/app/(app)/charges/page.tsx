import { Trash2 } from "lucide-react";

import { addRecurringExpense, deleteItem } from "@/app/actions/finance";
import { IconInput } from "@/components/finance/icon-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { getRecurringExpenses } from "@/lib/services/finance-summary";
import { formatCurrency } from "@/lib/utils";

export default async function ChargesPage() {
  const user = await requireCurrentUser();
  const charges = await getRecurringExpenses(user.id);
  const total = charges.reduce((sum, charge) => sum + charge.amount.toNumber(), 0);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Depenses recurrentes</h1>
        <p className="mt-2 text-muted-foreground">
          Ces lignes sont retirees automatiquement du revenu mensuel.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une charge</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addRecurringExpense} className="grid gap-4 sm:grid-cols-[80px_1fr_160px_auto]">
            <div className="space-y-2">
              <Label htmlFor="icon">Picto</Label>
              <IconInput id="icon" placeholder="🏠" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="label">Label</Label>
              <Input id="label" name="label" placeholder="Loyer" required />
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
          {charges.map((item) => (
            <div className="flex items-center justify-between gap-4 rounded-md bg-muted p-3" key={item.id}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">{formatCurrency(item.amount.toNumber())}</span>
                <form action={deleteItem}>
                  <input name="id" type="hidden" value={item.id} />
                  <input name="model" type="hidden" value="recurringExpense" />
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
