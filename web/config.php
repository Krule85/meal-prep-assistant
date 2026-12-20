<?php
// Stravovanie: nastavenia. Vyplňte údaje a súbor uložte.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'config.php') { http_response_code(403); exit; }

// Databáza: údaje nájdete vo WebAdmine v časti Databázy.
const DB_HOST = '';   // server databázy, napríklad mariadb106.websupport.sk
const DB_NAME = '';   // názov databázy
const DB_USER = '';   // používateľ databázy
const DB_PASS = '';   // heslo k databáze

// Správca (admin): meno a heslo (aspoň 5 znakov), ktoré si tu vymyslíte. Účet sa vytvorí sám pri prvom
// otvorení stránky. Potom heslo odtiaľto zmažte (zmeníte ho v aplikácii v časti Účet).
// Keď tu nič nevyplníte, správcom sa stane ten, kto sa na stránke zaregistruje ako prvý.
const ADMIN_NAME = 'admin';
const ADMIN_PASSWORD = '';

// Rodinný kód: vymyslite si ho a pošlite rodine. Bez neho sa nikto ďalší nezaregistruje.
// Prvý účet (váš) ho nepotrebuje a stane sa správcom.
const FAMILY_CODE = '';
const ALLOW_REGISTRATION = true;   // keď sa celá rodina zaregistruje, zmeňte na false

// Nepovinné: vyhľadávanie akcií cez AI. API kľúč získate na console.anthropic.com
// (platí sa podľa použitia). Keď je prázdny, tlačidlo vyhľadávania sa nezobrazí.
const AI_KEY = '';
const AI_MODEL = 'claude-sonnet-5-5';   // rýchlejší a lacnejší: 'claude-haiku-5-5'
const AI_DAILY_LIMIT = 20;              // najviac vyhľadávaní na osobu a deň
