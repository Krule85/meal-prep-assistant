# Stravovanie na vlastnom webe (Websupport)

Tento balík obsahuje aplikáciu Stravovanie s prihlásením a databázou. Každý z rodiny má vlastný účet a vlastné profily. Údaje sa ukladajú vo vašej databáze na Websupporte, takže ich máte na mobile aj na počítači.

## Čo je v balíku

| Súbor | Na čo slúži |
|---|---|
| `web/index.html` | samotná aplikácia |
| `web/api.php` | serverová časť: prihlásenie a ukladanie do databázy |
| `web/config.php` | **nastavenia, ktoré vyplníte** |
| `web/.htaccess`, `web/robots.txt` | ochrana nastavení a zákaz indexovania vo vyhľadávačoch |
| `web/manifest.webmanifest`, `web/icon.png` | ikona pri pridaní na plochu mobilu |

Tento návod nenahrávajte na server. Nahráva sa len obsah priečinka `web`.

## 1. Kúpte hosting a doménu

Vo Websupporte stačí **Webhosting Simple** a doména, napríklad `nase-stravovanie.sk`. Ak už doménu máte, môžete použiť aj tú.

## 2. Zapnite HTTPS

Prihláste sa na admin.websupport.sk a vyberte doménu. V časti **Web > Služby** kliknite na **Upraviť** a zapnite **Presmerovanie na HTTPS**. SSL certifikát sa zvyčajne aktivuje sám, môže to trvať pár minút.

Bez HTTPS aplikáciu nespúšťajte, lebo heslá by išli po sieti nešifrované.

## 3. Vytvorte databázu

Vo WebAdmine v časti **Databázy** vytvorte novú databázu MariaDB alebo MySQL. Zapíšte si:

- server databázy, napríklad `mariadb106.websupport.sk`
- názov databázy
- používateľa
- heslo

Tabuľky netreba zakladať, aplikácia si ich vytvorí sama pri prvom otvorení.

## 4. Vyplňte config.php

Súbor `web/config.php` otvorte v Poznámkovom bloku a doplňte:

- `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`: údaje databázy z kroku 3.
- `ADMIN_NAME` a `ADMIN_PASSWORD`: meno a heslo správcu (aspoň 8 znakov), ktoré si vymyslíte. Účet správcu sa vytvorí sám pri prvom otvorení stránky. Potom heslo z `config.php` zmažte, zmeníte ho v aplikácii. Keď to nevyplníte, správcom sa stane ten, kto sa zaregistruje ako prvý.
- `FAMILY_CODE`: rodinný kód, ktorý si vymyslíte, napríklad `slivka-2027`. Bez neho sa nikto ďalší nezaregistruje. Prvý účet (váš) ho nepotrebuje.
- `AI_KEY`: nepovinné. Ak chcete vyhľadávanie akcií cez AI, vytvorte si kľúč na console.anthropic.com a vložte ho sem. Platí sa podľa použitia. Keď ostane prázdny, tlačidlo vyhľadávania sa nezobrazí a akcie môžete zadávať ručne z letákov.

Hodnoty píšte medzi apostrofy, napríklad `const DB_NAME = 'stravovanie';`.

Súbor `config.php` obsahuje heslá. Nikomu ho neposielajte.

## 5. Nahrajte súbory

Vo WebAdmine v časti **Služby > vaša doména > Pokročilá konfigurácia > FTP účty** nájdete prihlasovacie údaje k FTP. Pripojte sa programom FileZilla alebo cez WebFTP v prehliadači (webftp.websupport.sk).

Na serveri uvidíte priečinky `logs`, `web` a `sub`. **Celý obsah priečinka `web` z balíka nahrajte do priečinka `web` na serveri**, vrátane súboru `.htaccess`. Ten je skrytý, takže ak ho nevidíte, zapnite si zobrazenie skrytých súborov.

## 6. Vytvorte si účet

Otvorte `https://vasadomena.sk`. Aplikácia je zamknutá a bez prihlásenia sa nedá používať. Ak ste vyplnili `ADMIN_NAME` a `ADMIN_PASSWORD`, prihláste sa ako správca. Inak vás aplikácia vyzve vytvoriť prvý účet a ten bude **správcom**. Ostatní sa zaregistrujú s rodinným kódom. Potom prejdete sprievodcom a vytvoríte si profil a jedálniček.

Ak sa namiesto prihlásenia ukáže chyba databázy, skontrolujte údaje v `config.php`.

## 7. Pozvite rodinu

Pošlite rodine adresu stránky a rodinný kód. Každý si vytvorí účet cez **Nový účet**, zadá meno, heslo a rodinný kód.

Keď sú všetci zaregistrovaní, v `config.php` zmeňte `ALLOW_REGISTRATION` na `false` a súbor nahrajte znova.

**Na plochu mobilu:** v iPhone otvorte stránku v Safari, ťuknite na Zdieľať a zvoľte **Pridať na plochu**. V Androide v Chrome otvorte menu a zvoľte **Pridať na plochu**.

## Časté otázky

**Niekto zabudol heslo.** Správca otvorí ikonu profilu vpravo hore. V časti **Účty v rodine** nastaví nové heslo a povie ho osobne. Svoje heslo si každý zmení v rovnakom okne.

**Nedá sa prihlásiť, aplikácia píše „Priveľa neúspešných pokusov“.** Po 10 zlých heslách z jednej siete sa prihlasovanie na 15 minút zablokuje. Ochráni to účty pred hádaním hesiel. Počkajte 15 minút.

**Vidia sa navzájom naše údaje?** Nie. Každý účet vidí len svoje profily, jedálničky, chladničku a denník. Spoločné sú len akcie z letákov.

**Vyhľadávanie akcií nefunguje alebo trvá dlho.** Skontrolujte `AI_KEY` a kredit na console.anthropic.com. Ak vyhľadávanie končí chybou po dlhom čakaní, zmeňte v `config.php` model na `'claude-haiku-5-5'`, ktorý je rýchlejší. `AI_DAILY_LIMIT` určuje, koľko vyhľadávaní môže jeden človek urobiť za deň.

**Zálohy.** Websupport zálohuje súbory aj databázy automaticky. Vlastnú zálohu stiahnete z databázy cez phpMyAdmin (Export). Aplikácia používa tabuľky s predponou `ln_`.

**Údaje z verzie v Claude.** Profily z aplikácie v Claude sa nepresúvajú automaticky. Sprievodca trvá asi 3 minúty.
