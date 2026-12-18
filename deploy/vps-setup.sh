#!/usr/bin/env bash
# Meal Prep Assistant: inštalácia na čistý Ubuntu/Debian VPS (nginx + PHP + SQLite, HTTPS cez Let's Encrypt).
# Spustenie ako root v priečinku s rozbaleným balíkom (obsahuje priečinok web/):
#   ADMIN_NAME=admin ADMIN_PASSWORD='...' FAMILY_CODE='...' DOMAIN=srv2283880.hstgr.cloud EMAIL=vas@email.sk bash deploy/vps-setup.sh
# Heslá sa zadávajú len ako premenné pri spustení. Nikde sa neukladajú okrem config.php na serveri.
set -euo pipefail
: "${DOMAIN:?nastavte DOMAIN}"; : "${ADMIN_NAME:?nastavte ADMIN_NAME}"; : "${ADMIN_PASSWORD:?nastavte ADMIN_PASSWORD}"; : "${FAMILY_CODE:?nastavte FAMILY_CODE}"
EMAIL="${EMAIL:-}"; SRC="$(cd "$(dirname "$0")/.." && pwd)/web"; ROOT=/var/www/mealprep; DATA=/var/lib/mealprep
[ -f "$SRC/api.php" ] || { echo "Nenašiel som $SRC/api.php"; exit 1; }
export DEBIAN_FRONTEND=noninteractive
apt-get update -y && apt-get install -y nginx php-fpm php-sqlite3 php-curl php-mbstring certbot python3-certbot-nginx
PHPV=$(php -r 'echo PHP_MAJOR_VERSION.".".PHP_MINOR_VERSION;'); SOCK=/run/php/php$PHPV-fpm.sock
mkdir -p "$ROOT" "$DATA"; cp -a "$SRC/." "$ROOT/"
# config.php: SQLite databáza mimo webového priečinka
php -r '
$q=fn($s)=>var_export($s,true);
$c="<?php\nif (basename(\$_SERVER[\"SCRIPT_FILENAME\"] ?? \"\") === \"config.php\") { http_response_code(403); exit; }\n".
"const DB_DSN = ".$q("sqlite:/var/lib/mealprep/app.sqlite").";\n".
"const ADMIN_NAME = ".$q(getenv("ADMIN_NAME")).";\nconst ADMIN_PASSWORD = ".$q(getenv("ADMIN_PASSWORD")).";\n".
"const FAMILY_CODE = ".$q(getenv("FAMILY_CODE")).";\nconst ALLOW_REGISTRATION = true;\n".
"const AI_KEY = \"\";\nconst AI_MODEL = \"claude-sonnet-5-5\";\nconst AI_DAILY_LIMIT = 20;\n";
file_put_contents("/var/www/mealprep/config.php",$c);'
chown -R www-data:www-data "$DATA"; chmod 750 "$DATA"; chown -R root:www-data "$ROOT"; chmod 640 "$ROOT/config.php"; find "$ROOT" -type d -exec chmod 755 {} +
cat > /etc/nginx/sites-available/mealprep <<N
server {
  listen 80; server_name $DOMAIN; root $ROOT; index index.html;
  location = /config.php { deny all; }
  location ~ \.php\$ { include snippets/fastcgi-php.conf; fastcgi_pass unix:$SOCK; fastcgi_read_timeout 180; }
  location / { try_files \$uri \$uri/ =404; }
}
N
ln -sf /etc/nginx/sites-available/mealprep /etc/nginx/sites-enabled/mealprep; rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx && systemctl enable --now "php$PHPV-fpm"
if [ -n "$EMAIL" ]; then certbot --nginx -d "$DOMAIN" -m "$EMAIL" --agree-tos -n --redirect; else echo "HTTPS preskočené: pridajte EMAIL=... a spustite znova"; fi
# prvé otvorenie vytvorí účet správcu v databáze; heslo potom odstráňte z config.php
curl -fsS "http://127.0.0.1/api.php?a=me" -H "Host: $DOMAIN" >/dev/null && echo "Hotovo: https://$DOMAIN"
echo "Teraz zmažte riadok ADMIN_PASSWORD v $ROOT/config.php (účet už existuje) a zmeňte root heslo."
