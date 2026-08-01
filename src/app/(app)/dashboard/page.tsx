import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { requireCurrentUser } from "@/lib/auth/current-user";
import { getDashboardData } from "@/lib/services/finance-summary";
import { cn, formatCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireCurrentUser();
  const data = await getDashboardData(user.id);
  const spentVsIncome =
    data.totalIncome > 0
      ? ((data.totalRecurringExpenses + data.totalExpenses) / data.totalIncome) * 100
      : 0;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header>
        <p className="text-sm font-medium text-muted-foreground">
          Ce mois-ci
        </p>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard label="Revenus" value={data.totalIncome} />
        <SummaryCard label="Charges recurrentes" value={data.totalRecurringExpenses} />
        <SummaryCard label="Depenses du mois" value={data.totalExpenses} />
        <SummaryCard label="Reste global" value={data.remainingGlobal} highlight />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Groupes de depense</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {data.groupProgress.map((group) => (
              <div className="space-y-2" key={group.id}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{group.icon}</span>
                    <div>
                      <p className="font-medium">{group.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(group.spent)} / {formatCurrency(group.planned)}
                      </p>
                    </div>
                  </div>
                  <p className={cn("text-sm font-semibold", group.remaining < 0 && "text-red-600")}>
                    {formatCurrency(group.remaining)} restants
                  </p>
                </div>
                <Progress value={group.percentage} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vue globale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Sorties vs revenus</span>
                <span>{Math.round(spentVsIncome)}%</span>
              </div>
              <Progress value={spentVsIncome} />
            </div>
            <div className="grid gap-3">
              <InfoRow label="Disponible apres charges" value={data.availableAfterRecurring} />
              <InfoRow label="Enveloppes prevues" value={data.totalPlannedGroups} />
              <InfoRow label="Depenses sans groupe" value={data.ungroupedExpenses} />
            </div>
            <Link className="inline-flex text-sm font-medium text-primary" href="/expenses">
              Ajouter une depense
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <Card className={highlight ? "border-primary" : undefined}>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={cn("text-3xl font-semibold", value < 0 && "text-red-600")}>
          {formatCurrency(value)}
        </p>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between border-b border-border pb-3 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("text-sm font-semibold", value < 0 && "text-red-600")}>
        {formatCurrency(value)}
      </span>
    </div>
  );
}
