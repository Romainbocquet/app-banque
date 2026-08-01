# Modele De Donnees

## User

Profil applicatif rattache a l'utilisateur Supabase.

Champs :

- `id`
- `email`
- `firstName`
- `lastName`
- `imageUrl`

## RecurringIncome

Ligne positive qui revient chaque mois.

Exemples :

- Revenu CDI : 2300 EUR
- Loyer Bagneux : 400 EUR

Champs :

- `label`
- `amount`
- `icon`
- `userId`

## RecurringExpense

Charge retiree automatiquement du revenu mensuel.

Exemples :

- Loyer
- Internet
- Electricite
- Epargne

Champs :

- `label`
- `amount`
- `icon`
- `userId`

## SpendingGroup

Enveloppe de depense prevue.

Exemples :

- Nourriture : 300 EUR
- Vacances : 150 EUR
- Sorties : 180 EUR

Champs :

- `label`
- `plannedAmount`
- `icon`
- `color`
- `userId`

## Expense

Depense reelle du mois.

Elle peut etre rattachee a un groupe ou rester sans groupe.

Champs :

- `label`
- `amount`
- `date`
- `spendingGroupId`
- `userId`
