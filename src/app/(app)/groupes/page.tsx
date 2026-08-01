import { Trash2 } from "lucide-react";

import { addSpendingGroup, deleteItem } from "@/app/actions/finance";
import { IconInput } from "@/components/finance/icon-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { getSpendingGroups } from "@/lib/services/finance-summary";
import { formatCurrency } from "@/lib/utils";

export default async function GroupesPage() {
  const user = await requireCurrentUser();
  const groups = await getSpendingGroups(user.id);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Groupes de depense</h1>
        <p className="mt-2 text-muted-foreground">
          Cree tes enveloppes : nourriture, sorties, vacances, loisirs.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Ajouter un groupe</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addSpendingGroup} className="grid gap-4 sm:grid-cols-[80px_1fr_140px_100px_auto]">
            <div className="space-y-2">
              <Label htmlFor="icon">Picto</Label>
              <IconInput id="icon" placeholder="🍽️" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="label">Label</Label>
              <Input id="label" name="label" placeholder="Nourriture" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plannedAmount">Budget</Label>
              <Input id="plannedAmount" min="0.01" name="plannedAmount" required step="0.01" type="number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="color">Couleur</Label>
              <Input id="color" name="color" type="color" defaultValue="#176B5B" />
            </div>
            <Button className="self-end" type="submit">Ajouter</Button>
          </form>
        </CardContent>
      </Card>
      <section className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <Card key={group.id}>
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{group.icon}</span>
                <div>
                  <p className="font-semibold">{group.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(group.plannedAmount.toNumber())} prevus
                  </p>
                </div>
              </div>
              <form action={deleteItem}>
                <input name="id" type="hidden" value={group.id} />
                <input name="model" type="hidden" value="group" />
                <Button className="size-9 bg-muted px-0 text-foreground hover:bg-border" type="submit">
                  <Trash2 className="size-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
