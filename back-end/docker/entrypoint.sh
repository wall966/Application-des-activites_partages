#!/bin/sh
# Prépare Laravel à chaque démarrage du conteneur (utile sur une installation neuve).
set -e
cd /var/www/html

# 1. Fichier .env local à partir du modèle
[ -f .env ] || cp .env.example .env

# 2. Dépendances PHP (vendor/ n'est pas versionné)
[ -f vendor/autoload.php ] || composer install --no-interaction --prefer-dist

# 3. Clé de l'application si elle est vide
grep -q '^APP_KEY=base64:' .env || php artisan key:generate --force

# 4. Tables de la base (PostgreSQL est déjà prêt grâce au healthcheck)
php artisan migrate --force

# 5. Lance la commande du Dockerfile (serveur PHP sur le port 8000)
exec "$@"
