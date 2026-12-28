# Réseau social — POC (nom provisoire)

## Démarrer le frontend

Avec Docker :

```bash
docker compose up --build
```

Sans Docker :

```bash
cd front-end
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

## Démarrer le backend (API Laravel)

Première fois, à la racine du dépôt :

```bash
cp .env.example .env    # puis choisir un DB_PASSWORD
docker compose up --build
```

Au démarrage, le conteneur `backend` fait tout seul : copie de `back-end/.env`,
`composer install`, génération de `APP_KEY` et migrations.

| Service | Adresse |
| --- | --- |
| API | http://localhost:8000/api/... |
| Mailpit (emails de dev) | http://localhost:8025 |
| PostgreSQL | localhost:5432 |

Commandes Laravel : `docker compose exec backend php artisan <commande>`
Tests back : `docker compose exec backend php artisan test`

## Branches

`main` (stable), `develop` (intégration), `feature/*` ; PR vers `develop` avec revue croisée.
