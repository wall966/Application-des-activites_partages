# Réseau social — POC (nom provisoire)

## Démarrer le frontend

Avec Docker :

```bash
docker compose up --build
```

Sans Docker :

```bash
cd front-end
cp .env.example .env
npm install
npm run dev
```

Le front est servi sur http://localhost:5173.

## Commandes front

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm test` | Tests (Vitest + Testing Library) |
| `npm run lint` | Lint |
| `npm run build` | Build de production |

## Branches

`main` (stable), `develop` (intégration), `feature/*` ; PR vers `develop` avec revue croisée.
