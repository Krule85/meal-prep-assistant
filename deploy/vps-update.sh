#!/usr/bin/env bash
# Bezpečná aktualizácia aplikácie na VPS. Nemení databázu, config.php ani nastavenia nginx (port ostáva, ako je).
# Spustenie na serveri: bash /root/mealprep/deploy/vps-update.sh
set -euo pipefail
REPO=/root/mealprep; ROOT=/var/www/mealprep
cd "$REPO" && git pull --ff-only origin main
command -v rsync >/dev/null || apt-get install -y rsync
# kopíruje len súbory aplikácie, config.php sa preskočí
rsync -a --exclude 'config.php' --exclude '*.sqlite' "$REPO/web/" "$ROOT/"
chown -R root:www-data "$ROOT"; chmod 640 "$ROOT/config.php"; find "$ROOT" -type d -exec chmod 755 {} +; find "$ROOT" -type f ! -name config.php -exec chmod 644 {} +
echo "Hotovo. Obnovte stránku v prehliadači (Ctrl+F5)."
