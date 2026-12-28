FROM php:8.3-cli

RUN apt-get update && apt-get install -y libpq-dev libpng-dev libjpeg-dev libwebp-dev libzip-dev unzip git \
 && rm -rf /var/lib/apt/lists/*

RUN docker-php-ext-configure gd --with-jpeg --with-webp \
 && docker-php-ext-install pdo_pgsql gd exif zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/entrypoint.sh && chmod +x /usr/local/bin/entrypoint.sh

WORKDIR /var/www/html

EXPOSE 8000

ENTRYPOINT ["entrypoint.sh"]

# php -S plutôt que "artisan serve" : artisan serve relit back-end/.env et ignorerait
# les variables DB_* / MAIL_* imposées par docker-compose.yml.
# server.php (fourni par Laravel) sert les fichiers de public/ et envoie tout le reste à index.php,
# même les URL avec un point (ex. /api/users.json). 4 workers pour traiter plusieurs requêtes en parallèle.
# server.php cherche index.php dans le dossier courant : on se place donc dans public/ (comme artisan serve).
ENV PHP_CLI_SERVER_WORKERS=4
CMD ["sh", "-c", "cd public && exec php -S 0.0.0.0:8000 ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php"]
