FROM php:8.3-fpm

RUN apt-get update && apt-get install -y \
    zip unzip curl git libzip-dev libpng-dev libonig-dev libxml2-dev \
    && docker-php-ext-install pdo_mysql zip mbstring exif pcntl bcmath

# COMPOSER STUFF
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# FIREBASE STUFF
# COPY resources/credentials/firebase_credentials.json /var/www/html/resources/credentials/firebase_credentials.json

WORKDIR /var/www/html
