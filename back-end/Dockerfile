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
# les variables DB_* / MAIL_* imposées par docker-compose.yml
CMD ["php", "-S", "0.0.0.0:8000", "-t", "public"]
