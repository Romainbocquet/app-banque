# Architecture

## Principe

L'application reste volontairement monolithique :

- pages App Router pour les ecrans
- Server Actions pour les mutations
- services serveur pour les calculs
- Prisma pour les acces base
- Supabase pour l'authentification

## Dossiers Importants

```text
src/app
```

Routes Next.js, layouts et server actions.

```text
src/components
```

Composants reutilisables : UI, sidebar, champs metier.

```text
src/lib
```

Clients techniques, services serveur, validations Zod.

```text
prisma
```

Schema, migrations et seed.

## Flux Auth

1. L'utilisateur se connecte via Supabase Auth.
2. Le middleware protege les routes privees.
3. `requireCurrentUser()` recupere l'utilisateur Supabase.
4. L'utilisateur est synchronise dans la table Prisma `User`.
5. Les donnees de depart sont creees si besoin.

## Calculs

Les calculs financiers sont faits cote serveur dans :

```text
src/lib/services/finance-summary.ts
```

Le dashboard ne stocke aucun total derive en base. Les totaux sont recalcules depuis les lignes existantes.
