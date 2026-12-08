# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Ottis’s Kitchen concept site
- Static site, no build step: `index.html`, `styles.css`, `script.js`, `assets/`.
- Preview locally: `python3 -m http.server $PORT --bind 0.0.0.0`.
- Content policy: **independent concept preview**. Never invent menu items, prices, address, hours, delivery areas, reviews or awards.
- Research outcome (Aug 2026 check): Facebook blocks scraping; its public page embed exposes only 5 recent posts. Exactly one dish is publicly evidenced — **Smoky Jollof, sold by the litre** (“signature taste”, order by DM). No prices, hours or address are published. All other dish ideas are unconfirmed and must NOT be listed as products.
- Page metadata from the embed: category Product/service, 1.7K followers, description “OTTIS SERVICES — Call/WhatsApp: 08104007794 — Book today!”, no Instagram. Phone field shows +234 810 400 7797 (conflicts with the verified …7794) — unresolved, ask owner.
- Menu markup: `.menu-grid` of six `.dish-card`s (3 cols desktop / 2 tablet / 1 mobile). Smoky Jollof is the only business-confirmed dish; Fried Rice, Coconut Rice, Grilled Chicken, Small Chops and Egusi & Pounded Yam are a **sample line-up added at the owner's request** and carry `.dish-status--wait` ("To confirm"). Never present them as confirmed; flip to `.dish-status--ok` only when the owner confirms. Each card's WhatsApp `?text=` must contain the dish name.
- Required visible text:
  - `Concept preview — business details, menu and prices to be confirmed.` (top bar + footer)
  - `Sample food images for this concept only; actual menu and photos to be confirmed.` (gallery + footer)
  - Hero caption: stock photo is not a photo of Ottis’s Kitchen’s food.
- Imagery: 16 local WebP photographs in `assets/photos/`, all from Wikimedia Commons with verified licences (2 CC0 incl. a crop, 1 CC BY-SA 4.0, 8 further CC BY-SA 4.0); the single CC BY 2.0 file (`grilled-plantain.webp`) is unused; the footer lists 14 credits for the 14 photographs actually shown. Unsplash's key never arrived and Pexels blocks bots (403), so new dish photos come from Wikimedia Commons via its API. Unsplash is wired up in `scripts/fetch-unsplash.mjs` but has never run: `UNSPLASH_ACCESS_KEY` is absent from this workspace. Never hardcode the key; never ship it to the browser. Do not describe them as the business’s dishes or attach them to menu rows. Keep per-image credit, licence link and “resized” note in the footer and `README.md`.
- Unused legacy SVGs (`hero-dish.svg`, `dish-*.svg`, `about-pot.svg`) remain from the first draft; don’t reintroduce them. `pattern-food.svg` and `favicon.svg` are active.
- WhatsApp: 12 CTA links use `https://wa.me/2348104007794` with the single pre-filled message (curly apostrophes encoded as `%E2%80%99`). Three plain number links open chat without text. Keep number + message consistent everywhere.
- Sections: hero, about, menu, popular, gallery, why, reviews, how to order, contact, footer. Reviews section links to Facebook and deliberately contains no quotes. No checkout, payment or booking flow — WhatsApp only.
- Palette variables at the top of `styles.css` (`--cream`, `--green`, `--orange`, `--orange-deep`, `--green-deep`). Fraunces + DM Sans; Caveat no longer used.
- Gallery is CSS multi-column (1/2/3 at 560/960 px). Breakpoints: 1080, 900 (nav drawer + sticky bar), 720, 430.
- Accessibility checks: no overflow 320–1920, AA text contrast, 44 px primary buttons, alt text, heading order, no console errors.
- Browser checks used `/usr/lib/chromium/chromium-headless-shell` with Playwright from `/opt/freecode-tools/node_modules`.
- `README.md` is the handover guide for replacing photos/placeholders, licences and publishing. `artifacts/` holds chat preview JPGs, not part of the site.
- Git: repo `michel123-ice/ottis-kitchen-concept` (public), branch `main`. Live site via GitHub Pages: https://michel123-ice.github.io/ottis-kitchen-concept/ — pushing to `main` republishes it.
- `.gitignore` excludes `.freecode/` and `.freecode-source-ready` (workspace internals); all site files, photos, artifacts and docs are tracked.
- Published freecode.page copy: https://s-prod-63c43d94-e050-4a19-b37a-7cedf3855e25.freecode.page/ — publishing uses the staged `dist/` folder (git-ignored copy of site files). Update it via the workspace panel → **+** → **Publish** → **Update site**.
- Freecode injects a `data-freecode-site-badge` (108×44, bottom-left) into the published copy only. The mobile sticky bar stacks caption-above-button at ≤560 px so the badge never covers its text; keep that clearance if the bar changes.

## Publishing route

Freecode Publish refuses static-only publishing while a project secret is saved (there is a
shared `UNSPLASH_ACCESS_KEY`). So the project ships a minimal static Worker:
`wrangler.jsonc` (`assets.directory: ./dist`, binding `ASSETS`) + `worker/index.js`, which only
serves `dist` and redirects `/index.html` to `/`. It never reads the secret — keep it that way
so the key cannot reach the browser. Rebuild `dist/` before each publish; `not_found_handling`
is `single-page-application`, and Freecode rejects `observability` in wrangler config.
