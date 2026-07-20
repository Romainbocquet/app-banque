import { ArrowRight, Landmark, PieChart, WalletCards } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const highlights = [
  {
    title: "Budget mensuel",
    description: "Revenus, charges fixes, epargne automatique et disponible.",
    icon: WalletCards,
  },
  {
    title: "Depenses lisibles",
    description: "Categories, enveloppes et progression par poste.",
    icon: PieChart,
  },
  {
    title: "Patrimoine net",
    description: "Assets, dettes, contributions et vision long terme.",
    icon: Landmark,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-8 text-foreground sm:px-8 lg:px-12">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-between gap-12">
        <nav className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Personal finance dashboard
            </p>
            <h1 className="text-xl font-semibold">Mon Budget</h1>
          </div>
          <Button asChild href="/dashboard">
            Ouvrir
            <ArrowRight className="size-4" />
          </Button>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Cockpit financier personnel
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-6xl">
              Piloter son mois, ses enveloppes et son patrimoine dans un seul
              espace.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Une base SaaS rapide et propre pour suivre les revenus, charges,
              depenses variables, epargne et actifs avec Next.js, Supabase et
              Prisma.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Resume mensuel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <Metric label="Revenus" value="2 300 EUR" />
              <Metric label="Charges fixes" value="957 EUR" />
              <Metric label="Epargne automatique" value="350 EUR" />
              <div className="rounded-md bg-primary p-4 text-primary-foreground">
                <p className="text-sm opacity-80">Budget disponible</p>
                <p className="mt-1 text-3xl font-semibold">993 EUR</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon className="size-5 text-primary" />
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
