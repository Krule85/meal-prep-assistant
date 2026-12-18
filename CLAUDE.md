# Working on Meal Prep Assistant

- The owner (Misko) writes in Slovak; answer in Slovak unless he writes in another language.
- Edit `src/app.html`, `src/data.js`, `src/i18n/*.js`, `web/hosted.js`, `web/api.php`. Never edit `dist/*` or `web/index.html` by hand.
- After every change: run `python3 build.py`, check the page in a headless browser (phone width 390 px and desktop, light and dark), then commit and push to `main`.
- New user-facing Slovak text needs an English and Korean line in `src/i18n/i18n_1_ui.js` (`slovak|english|korean`).
- The live app is also a claude.ai artifact (https://claude.ai/artifact/RHPBT3qkiJ5shFHm1DCKoV) built from `dist/index.html`. Its page can be changed from other sessions; when a publish is refused, merge those changes into `src/` first, then commit them too.
- `web/config.php` stays an empty template. Never commit database passwords, the family code or API keys.
