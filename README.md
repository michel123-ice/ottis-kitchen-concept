# Ottis’s Kitchen — concept preview site

A static, mobile-first one-page concept for a Lagos food business. No framework, no build step, no dependencies: open `index.html` and it works.

> **This is an independent concept preview.** It was not commissioned, approved or operated by Ottis’s Kitchen. No dishes, prices, address, hours, delivery areas, reviews or awards have been invented. Every menu line is a placeholder.
>
> **Concept preview — business details, menu and prices to be confirmed.**
>
> **Sample food images for this concept only; actual menu and photos to be confirmed.**

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All content, placeholders and every WhatsApp link |
| `styles.css` | Colours, type, layout and responsive rules |
| `script.js` | Mobile menu, scroll spy, header shadow, gentle reveals |
| `assets/photos/*.webp` | The 10 local, optimised food photographs used on the page |
| `assets/pattern-food.svg` | Faint pattern in the green CTA band |
| `assets/favicon.svg` | Browser tab icon |
| `artifacts/` | Preview images for sharing, not part of the site |

The older `hero-dish.svg`, `dish-*.svg` and `about-pot.svg` illustrations are kept as unused reference from the first draft. Nothing on the page references them.

## Preview locally

```sh
python3 -m http.server 3000
```

Open <http://localhost:3000>.

## 1. WhatsApp buttons

All 12 CTA links point to **+234 810 400 7794** and carry this exact pre-filled message:

> Hello Ottis’s Kitchen, I’d like to see your current menu and prices and ask about booking.

That includes the header, hero, six menu-row arrows, the menu note, both booking buttons and the sticky mobile bar. Three further links (in About, the booking address line and the footer) open the same chat with no message.

Search `index.html` for `wa.me/2348104007794`. If the number changes, replace it everywhere in international format with no `+`, spaces or dashes, and keep the `?text=...` part so the message stays pre-filled. The message is URL-encoded (note `%E2%80%99` for the curly apostrophe); re-encode it if you change the wording.

There is no checkout, payment, order or booking system — every button only opens WhatsApp.

## 2. Replace the menu placeholders

In `index.html`, find the six `<div class="menu-row">` blocks inside `.menu-list`. Each currently reads:

```html
<h3>Menu item <span>— details to be confirmed</span></h3>
<p>A short description of the dish will sit here, once the kitchen confirms it.</p>
<p class="menu-price">Price to be confirmed</p>
```

Replace the placeholder heading, description and price with confirmed details, for example:

```html
<h3>Jollof rice</h3>
<p>Served with grilled chicken and fried plantain.</p>
<p class="menu-price">₦0,000</p>
```

Only add details the business confirms. To add a dish, duplicate one whole `<div class="menu-row">` block. To remove one, delete the block. Each row already has an arrow button that opens the pre-filled WhatsApp chat, so it works for any dish.

When menu, prices and photos are confirmed, update the menu section aside (“Every line below is a placeholder…”), the `.status-pill` text, the `.menu-note` paragraph, and the “Waiting on the business” list in About. Keep the top concept bar and footer disclaimer until the business has approved the site.

## 3. Replace the sample photographs

All ten photographs are **illustrative stock images**, not photographs of Ottis’s Kitchen’s food. They were downloaded from Wikimedia Commons, resized, and re-encoded to local WebP files; the page never hotlinks an image. Each one is labelled “Sample photo” / “Stock photo”, and the gallery note repeats the disclaimer.

| Used as | Local file | Subject | Photographer | Licence | Original file page |
| --- | --- | --- | --- | --- | --- |
| Hero | `hero-jollof.webp` | Nigerian jollof rice | Kambai Akau | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Nigerian_Jollof_rice_%40Tyap_Wiki_Zaria_Outreach.jpg) |
| Gallery | `grilled-plantain.webp` | Grilled plantain | Mark Bonica | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Grilled_plantain.jpg) |
| Gallery | `suya-skewers.webp` | Steak suya | Wikipedianaija | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Steak_Suya.jpg) |
| Gallery | `porridge-yam.webp` | Porridge yam | NiferO | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:A_plate_of_delicious_well_garnished_porridge_yam_ready_to_eat.jpg) |
| Gallery | `chicken-suya.webp` | Chicken suya | Nakandealiyu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Chicken_suya_also_known_as_kebab.jpg) |
| Gallery | `market-produce.webp` | Tomatoes and onions | Umshushima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Display_of_tomatoes_and_onions.jpg) |
| Gallery | `jollof-chicken.webp` | Jollof rice and chicken | Count Zugu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Jollof_Rice_and_Chicken.jpg) |
| Gallery | `soup-and-swallow.webp` | Tuwon masara and soup | Saalyha Eeman | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:A_plate_of_Tuwon_Masara_and_soup.jpg) |
| Gallery | `cooking-pot.webp` | Cooking pot on fire | Chuks Zilo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:COOKING_POT_ON_FIRE.jpg) |
| About | `suya-preparation.webp` | Suya being spiced before grilling | Kambai Akau | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Suya_preparation_for_grilling_1.jpg) |

Attribution, licence links and an indication that the files were resized are shown in the page footer under **Photo credits & licences**. Keep that block while these sample photos remain. CC BY-SA 4.0 images are adapted (resized) and shared under the same licence; CC BY 2.0 requires attribution; CC0 has no conditions but is credited anyway.

### Swapping in the kitchen’s own photos

1. Get photos from Ottis’s Kitchen with permission to use them on the website.
2. Crop to a pleasing shape, resize to about 900 px wide for gallery/about and 1400 px for the hero, and save as WebP (quality ~70–80) to keep each file well under 250 KB. Keep the `width`/`height` attributes in the HTML in step with the new files.
3. Replace the file in `assets/photos/` using the same filename, or update the `src` and keep the existing `alt`, `loading="lazy"` and dimensions.
4. Write `alt` text that describes the actual photo, e.g. `alt="Jollof rice and grilled chicken prepared by Ottis’s Kitchen"`.
5. Remove the “Sample photo” badge, the “Stock photo” tags, the hero figcaption warning, the gallery note and the footer photo-credit list once every sample photo has been replaced. If any sample remains, keep the note for that image.
6. Update the `.about-chip` label (“Sample photo — food preparation”) and the `og:image` path if the hero changes.

Do not describe a stock photo as one of the business’s dishes, and do not attach a gallery photo to a specific menu row.

## 4. Confirmed vs pending details

The About section lists what is verified for this preview (Lagos food-service business, WhatsApp bookings, the verified line) and what is still missing (dish names and prices, hours, address and delivery areas, real photos).

When the business supplies a detail:

1. Replace the matching `<li>` in the “Waiting on the business” list.
2. Move it to the “Confirmed for this preview” list, or rename those two cards once the page becomes official.
3. For an address, only add a map once the exact location is confirmed.
4. Do not add hours, delivery areas or history until the business confirms them in writing.

## 5. Disclaimers to remove after approval

Once Ottis’s Kitchen reviews and approves the site, remove or replace:

- The green top bar (concept-preview wording).
- The hero photo caption warning and the gallery note.
- The “Sample photo” / “Stock photo” labels.
- The photo-credit `<details>` block, if no sample photos remain.
- The “About this concept” wording and the pending/confirmed lists.
- The footer disclaimer paragraphs.

Until then, keep them: they make clear that this is a proposal, not an official site. Do not claim the business commissioned or approved it.

## 6. Colours, fonts and layout

Colours are CSS variables at the top of `styles.css`:

| Variable | Value | Used for |
| --- | --- | --- |
| `--cream` | `#f7f1e4` | Page background |
| `--cream-2` | `#fbf6ea` | Menu band, cards |
| `--green` | `#1d4a24` | Buttons, headings, CTA band |
| `--green-deep` | `#143318` | Header wordmark, footer |
| `--orange` | `#c25b2c` | Accent headline and underline |
| `--orange-deep` | `#9d4319` | Small accent text and orange button (contrast) |

Fonts are Fraunces (display) and DM Sans (text), loaded from Google Fonts in `index.html`. Caveat is no longer used; its variable can be removed if you tidy further.

Layout notes:

- `--shell: 1180px`, gutters scale with `clamp()`.
- The gallery uses CSS multi-column: one column on phones, two from 560 px, three from 960 px.
- The About arch crops photos to a 4:4.6 portrait shape.
- Breakpoints: 1080, 900 (nav drawer + sticky bar), 720, 430.
- The sticky mobile WhatsApp bar appears at 900 px and below; `body` gets bottom padding so it never covers the footer.

## Accessibility and performance notes

- Mobile-first; checked from 320 px to 1920 px with no horizontal overflow.
- Text colours checked against their backgrounds for WCAG AA contrast.
- Visible keyboard focus, skip link, labelled buttons, landmarks and descriptive `alt` text.
- Sticky mobile CTA and main buttons are at least 44 px tall; header and footer links have enlarged hit areas.
- Reduced-motion preferences are respected; content is visible without JavaScript.
- All ten photos total roughly 0.6 MB; hero is preloaded, the rest are lazy-loaded with intrinsic dimensions, and no image is upscaled.
- No tracking scripts, no third-party JavaScript, no cookies.

## Publishing

The site is pure static files; `index.html` must stay at the root with `assets/` beside it. No server code is needed.

If you publish from Freecode, open the workspace panel (top right), tap **+**, choose **Publish**, then **Publish site** (or **Update site** for an existing link). The resulting URL is an unofficial concept preview, not an official Ottis’s Kitchen site.

## Verification performed

- Chromium checks at 320, 360, 390, 430, 768, 1024, 1440 and 1920 px.
- All 10 images load and are not upscaled; no horizontal overflow; sections do not overlap.
- Both required CTAs, the six menu arrows, the header button and the sticky bar open `https://wa.me/2348104007794` with the exact decoded message.
- No `<form>`, input, checkout or payment element exists.
- Photo credits expand, alt text is present, heading order is valid, and sampled text passes AA contrast.

## Published copies

- Repository: <https://github.com/michel123-ice/ottis-kitchen-concept> (public)
- Live GitHub Pages site: <https://michel123-ice.github.io/ottis-kitchen-concept/>
- Freecode-hosted copy: <https://s-prod-63c43d94-e050-4a19-b37a-7cedf3855e25.freecode.page/> (re-publish from the workspace panel → **Publish** → **Update site** after changes)
- That host injects a small fixed badge at the bottom-left. `script.js` detects `[data-freecode-site-badge]`, adds `has-host-badge` to `<body>`, and the CSS lifts the sticky bar above it. If the freecode.page copy predates that change, tap **Update site** once.

Both are the unofficial concept preview, not an official Ottis’s Kitchen site. Pushing to `main` republishes the Pages site automatically. Asset paths are relative, so the site also works from a project subpath or any static host.
