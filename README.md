# Meal Prep Assistant

Rodinný plánovač jedál: jedálniček na mesiac podľa cieľov a makier, nákupný zoznam na celé balenia s akciami z letákov, zásoby (chladnička a špajza), denný tracker, recepty a databáza ingrediencií. Slovenčina, angličtina a kórejčina, svetlý a tmavý režim, výber farby.

## Čo je kde

| Cesta | Obsah |
|---|---|
| `src/app.html` | Celá aplikácia: vzhľad, logika, obrazovky |
| `src/data.js` | Ingrediencie (nutričné hodnoty, ceny) a recepty |
| `src/i18n/` | Preklady (EN, KO) |
| `web/` | Verzia na vlastný hosting s PHP a MySQL (Websupport): `api.php`, `config.php`, `hosted.js` |
| `deploy/` | Skripty pre vlastný server (VPS): `vps-setup.sh` prvá inštalácia, `vps-update.sh` bezpečná aktualizácia (nemení databázu ani `config.php`) |
| `NAVOD.md` | Návod na nahratie na Websupport |
| `build.py` | Zostaví `dist/` a `web/index.html` |
| `dist/index.html` | Hotová aplikácia v jednom súbore |
| `dist/Stravovanie-web.zip` | Balík na nahratie na Websupport |

## Zostavenie

```
python3 build.py
```

Upravujú sa súbory v `src/` a `web/hosted.js`, `web/api.php`. Súbory `dist/*`, `web/index.html` a `web/manifest.webmanifest` vznikajú zostavením.

## Spustenie

- **Bez servera:** otvorte `dist/index.html` v prehliadači. Profily sa ukladajú len v tom prehliadači.
- **Websupport s prihlásením:** postup je v `NAVOD.md`.
- **GitHub Pages:** v repozitári zapnite Settings → Pages → Source: **GitHub Actions**. Po každom pushi sa `dist/index.html` zverejní ako web. Pri súkromnom repozitári to vyžaduje platený plán GitHub. Táto verzia nemá prihlásenie ani databázu, profily sa ukladajú v prehliadači.

> **Pozor:** `web/config.php` je v repozitári prázdna šablóna. Heslo k databáze, rodinný kód ani API kľúč sem nikdy neukladajte. Vyplňte ich až na serveri.
