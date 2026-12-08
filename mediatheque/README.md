# Médiathèque

Application React + TypeScript pour le TP final. Elle utilise Vite, Tailwind CSS 4,
React Router, TanStack Query, Zustand, Zod, React Hook Form et MSW.

## Prérequis

Node.js 22.12 ou plus récent.

## Démarrer

Dans `mediatheque/`, ouvrez deux terminaux :

```sh
npm install
npm run db:reset
npm run api
```

Dans le second terminal :

```sh
npm run dev
```

Ouvrez <http://localhost:5173>. Comptes de démonstration :

- `lea@mediatheque.fr` / `lea` (lectrice)
- `tom@mediatheque.fr` / `tom` (lecteur)
- `admin@mediatheque.fr` / `admin` (administratrice)

## Vérifications

```sh
npm run typecheck
npm run lint
npm run test:run
npm run build
npm run check-db
node scripts/check-db.ts db-corrompu.json
```

`npm run check-db` valide le `db.json` local. Le script accepte un chemin de fichier
en argument pour contrôler d'autres bases.

## Notes

Le proxy Vite relaie `/api` vers le serveur local sur le port 3001. Pour un déploiement,
configurez `VITE_API_URL` vers une API accessible et configurez CORS ou un reverse proxy
sur l'hébergement. Les variables `VITE_*` sont intégrées au code client : ne jamais y
placer de secrets.
