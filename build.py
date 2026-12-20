#!/usr/bin/env python3
"""Builds the app from src/.

dist/index.html  - the whole app in one file (Claude artifact, or open it in a browser: data stays in that browser)
web/index.html   - the self-hosted version for PHP hosting (Websupport): upload the web/ folder
dist/Stravovanie-web.zip - the web/ folder plus NAVOD.md, ready to upload
"""
import glob, json, os, re, zipfile
root = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(root, *a)
rd = lambda f: open(P(f), encoding="utf-8").read()

i18n = sorted(glob.glob(P("src", "i18n", "i18n_*.js")))
app = rd("src/app.html").replace("/*DATA*/", rd("src/data.js") + "\n" + "\n".join(open(f, encoding="utf-8").read() for f in i18n))
os.makedirs(P("dist"), exist_ok=True)
SKEL = ('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>'
        ':root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
        'html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}'
        'img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n')
SPRITE = rd("src/logo-sprite.html")  # shared SVG symbol of the app logo (#mpaLogo)
SKEL = SKEL[:-1] + SPRITE + "\n"
HERO = rd("src/login-hero.js")
demo = HERO + rd("src/demo-login.js")  # TESTOVACIA ukážka prihlásenia, len v artifacte (dist/), nie vo web/
open(P("dist", "index.html"), "w", encoding="utf-8").write(SKEL + app + "\n<script>\n" + demo + "</script>\n</body></html>\n")

URL = "https://krule85.github.io/meal-prep-assistant/"
OG = ('<title>Meal Prep Assistant</title><meta name="description" content="Jedálniček, nákup a zásoby pre rodinu">'
      '<meta property="og:type" content="website"><meta property="og:site_name" content="Meal Prep Assistant"><meta property="og:title" content="Meal Prep Assistant">'
      '<meta property="og:description" content="Jedálniček, nákup a zásoby pre rodinu"><meta property="og:url" content="%s"><meta property="og:locale" content="sk_SK">'
      '<meta property="og:image" content="%sog.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
      '<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="icon.png">') % (URL, URL)
open(P("dist", "pages.html"), "w", encoding="utf-8").write((SKEL + app + "\n<script>\n" + demo + "</script>\n</body></html>\n").replace("<meta charset=utf8>", "<meta charset=utf8>" + OG, 1))  # GitHub Pages variant with link-preview tags

s = re.sub(r'<meta name="claude:[^>]*>\n?', "", app)
s = re.sub(r'<link rel="icon" href="data:[^>]*>\n?', "", s)  # web keeps icon.png as favicon
h = s.index("</style>") + len("</style>"); i = s.index("<script>")
head = '''<!doctype html>
<html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#1d6847"><meta name="apple-mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.png"><link rel="apple-touch-icon" href="icon.png">
<style>body{margin:0}:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>
'''
web = head + s[:h] + "\n</head><body>\n" + SPRITE + "\n" + s[h:i] + "<script>\n" + HERO + rd("web/hosted.js") + "</script>\n" + s[i:] + "\n</body></html>\n"
open(P("web", "index.html"), "w", encoding="utf-8").write(web)
json.dump({"name": "Meal Prep Assistant", "short_name": "Meal Prep", "start_url": ".", "display": "standalone", "background_color": "#f3f4ef", "theme_color": "#1d6847",
           "icons": [{"src": "icon.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}]},
          open(P("web", "manifest.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False)

with zipfile.ZipFile(P("dist", "Stravovanie-web.zip"), "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(P("web"))):
        z.write(P("web", f), "stravovanie/web/" + f)
    z.write(P("NAVOD.md"), "stravovanie/NAVOD.md")
print("dist/index.html", len(app), "| web/index.html", len(web))
