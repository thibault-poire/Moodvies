# Moodvies

Socle initial de l’application Moodvies. Aucune fonctionnalité de recommandation n’est incluse pour le moment.

## Stack

- Next.js avec l’App Router et TypeScript
- Tailwind CSS et shadcn/ui
- oxlint pour le lint
- oxfmt pour le formatage

## Démarrage

```bash
pnpm install
pnpm run dev
```

L’application est disponible sur `http://localhost:3000`.

## Vérifications

```bash
pnpm run lint
pnpm run typecheck
pnpm run format:check
pnpm run build
```

Ou pour regrouper le lint, le typage et le contrôle du formatage :

```bash
pnpm run check
```
