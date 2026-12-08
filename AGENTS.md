# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Ottis’s Kitchen concept site
- Static site, no build step: `index.html`, `styles.css`, `script.js`, `assets/`.
- Preview locally: `python3 -m http.server $PORT --bind 0.0.0.0`.
- Content policy: **independent concept preview**. Never invent menu items, prices, address, hours, delivery areas, reviews or awards. Six menu rows are placeholders only.
- Required visible text:
  - `Concept preview — business details, menu and prices to be confirmed.` (top bar + footer)
  - `Sample food images for this concept only; actual menu and photos to be confirmed.` (gallery + footer)
  - Hero caption: stock photo is not a photo of Ottis’s Kitchen’s food.
- Imagery: 10 local WebP photographs in `assets/photos/`, all from Wikimedia Commons with verified licences (1 CC0, 1 CC BY 2.0, 8 CC BY-SA 4.0). Do not describe them as the business’s dishes or attach them to menu rows. Keep per-image credit, licence link and “resized” note in the footer and `README.md`.
- Unused legacy SVGs (`hero-dish.svg`, `dish-*.svg`, `about-pot.svg`) remain from the first draft; don’t reintroduce them. `pattern-food.svg` and `favicon.svg` are active.
- WhatsApp: 12 CTA links use `https://wa.me/2348104007794` with the single pre-filled message (curly apostrophes encoded as `%E2%80%99`). Three plain number links open chat without text. Keep number + message consistent everywhere.
- Required button labels: “Ask for the menu” and “Enquire about booking”. No checkout, payment or booking flow — WhatsApp only.
- Palette variables at the top of `styles.css` (`--cream`, `--green`, `--orange`, `--orange-deep`, `--green-deep`). Fraunces + DM Sans; Caveat no longer used.
- Gallery is CSS multi-column (1/2/3 at 560/960 px). Breakpoints: 1080, 900 (nav drawer + sticky bar), 720, 430.
- Accessibility checks: no overflow 320–1920, AA text contrast, 44 px primary buttons, alt text, heading order, no console errors.
- Browser checks used `/usr/lib/chromium/chromium-headless-shell` with Playwright from `/opt/freecode-tools/node_modules`.
- `README.md` is the handover guide for replacing photos/placeholders, licences and publishing. `artifacts/` holds chat preview JPGs, not part of the site.
- Git: repo `michel123-ice/ottis-kitchen-concept` (public), branch `main`. Live site via GitHub Pages: https://michel123-ice.github.io/ottis-kitchen-concept/ — pushing to `main` republishes it.
- `.gitignore` excludes `.freecode/` and `.freecode-source-ready` (workspace internals); all site files, photos, artifacts and docs are tracked.
- Published freecode.page copy: https://s-prod-63c43d94-e050-4a19-b37a-7cedf3855e25.freecode.page/ — publishing uses the staged `dist/` folder (git-ignored copy of site files). Update it via the workspace panel → **+** → **Publish** → **Update site**.
- Freecode injects a `data-freecode-site-badge` (108×44, bottom-left) into the published copy only. The mobile sticky bar stacks caption-above-button at ≤560 px so the badge never covers its text; keep that clearance if the bar changes.
