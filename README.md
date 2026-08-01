# Mon Budget

Application personnelle de pilotage mensuel du budget.

Le produit est volontairement simple : il sert a repondre rapidement a la question
"combien est-ce qu'il me reste ce mois-ci ?".

## Stack

- Next.js 15
- TypeScript
- App Router
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- Prisma ORM
- Zod

## Fonctionnement Metier

L'application repose sur 4 concepts simples :

- Revenus recurrents : lignes positives qui entrent chaque mois.
- Depenses recurrentes : charges retirees automatiquement du revenu mensuel.
- Groupes de depense : enveloppes prevues pour le mois, par exemple nourriture ou sorties.
- Depenses : achats reels du mois, rattaches a un groupe ou non.

Le dashboard calcule :

```text
Revenus du mois = somme des revenus recurrents
Charges recurrentes = somme des depenses recurrentes
Disponible apres charges = revenus - charges recurrentes
Depenses du mois = somme des depenses ponctuelles
Reste global = revenus - charges recurrentes - depenses du mois
```

Par groupe :

```text
Reste du groupe = montant prevu - depenses rattachees au groupe
```

## Routes

- `/dashboard` : cockpit mensuel par defaut.
- `/profile` : nom, prenom, email, photo.
- `/revenus` : revenus recurrents positifs.
- `/charges` : depenses recurrentes.
- `/groupes` : enveloppes de depense.
- `/expenses` : depenses ponctuelles du mois.

Anciennes routes conservees en redirection :

- `/budget` -> `/groupes`
- `/transactions` -> `/expenses`
- `/settings` -> `/profile`
- `/patrimoine` -> `/dashboard`

## Installation

```bash
npm install
```

## Variables D'environnement

Creer ou completer `.env` et `.env.local`.

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

NEXT_PUBLIC_SUPABASE_URL="https://..."
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."
```

Les URLs Prisma viennent de Supabase :

```text
Project > Connect > ORMs > Prisma
```

## Commandes

Demarrer le serveur local :

```bash
npm run dev
```

Generer le client Prisma :

```bash
npm run prisma:generate
```

Appliquer une migration en developpement :

```bash
npm run prisma:migrate
```

Remplir les donnees de depart :

```bash
npm run db:seed
```

Lint :

```bash
npm run lint
```

Build :

```bash
npm run build
```

## Notes De Collaboration

Le serveur et le build ne doivent pas etre lances automatiquement par l'assistant.
Si une validation runtime est necessaire, demander confirmation avant toute commande.
