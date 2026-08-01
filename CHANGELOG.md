# Changelog

## 0.2.0 - Refonte Simplifiee

- Remplacement du modele initial finance complexe par un cockpit mensuel simple.
- Ajout des entites Prisma :
  - `RecurringIncome`
  - `RecurringExpense`
  - `SpendingGroup`
  - `Expense`
- Ajout des pages :
  - `/profile`
  - `/revenus`
  - `/charges`
  - `/groupes`
  - `/expenses`
- Refonte du dashboard autour du reste global et des groupes de depense.
- Ajout d'un champ picto avec suggestions, tout en gardant la saisie libre.
- Ajout d'un etat actif dans la sidebar.
- Conservation des anciennes routes avec redirections.

## 0.1.0 - Socle Initial

- Initialisation Next.js 15, TypeScript, Tailwind CSS.
- Ajout Supabase Auth.
- Ajout Prisma 7 avec Supabase Postgres.
- Ajout du layout prive avec sidebar.
- Premiere version budget/transactions, ensuite remplacee par la refonte simplifiee.
