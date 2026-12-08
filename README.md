# Ottis’s Kitchen — concept preview site

A static, mobile-first site for a Lagos food business, built as an **independent concept
preview**. No framework, no build step: open `index.html` and it works.

> **Concept preview — business details, menu and prices to be confirmed.**
>
> Not commissioned, approved or operated by Ottis’s Kitchen. Nothing in the menu has been
> invented: the only dish shown is the one the business publishes itself.

---

## 1. What the business research found

### Source 1 — the official Facebook page

`https://www.facebook.com/p/Ottiss-Kitchen-61591015022995/`

Facebook blocks ordinary page scraping (302/400 to a login wall). The page’s **public embed**
(`/plugins/page.php`) does return structured data, and that is the source used here. It exposes
the profile metadata and the five most recent posts only — not the full archive, photos or videos.

Metadata recovered from that embed:

| Field | Value |
| --- | --- |
| Page name | Ottis’s Kitchen |
| Canonical page | `facebook.com/1174739919056001` |
| Category | Product/service |
| Followers | 1.7K (rounded, as displayed) |
| Page description | “OTTIS SERVICES — Call/WhatsApp: 08104007794 — Book today!” |
| Instagram | none linked on the page (`pageInstagram: null`) |
| Verified badge | no |

Posts visible (5 total, Sept–Oct 2026):

| Date | Type | Caption / content | Menu value |
| --- | --- | --- | --- |
| 2026-09-01 | video | “🔥🍚 Spot our Smoky Jollof in Litres! … Perfectly smoky, delicious, and made with love! … Ottis Kitchen signature taste! 👌🏽 DM to order 📩” | **Confirms Smoky Jollof, sold by the litre, ordered by DM** |
| 2026-09-02 | video | no caption | none |
| 2026-09-29 | video | no caption | none |
| 2026-10-06 | video | Nigeria Independence celebration at “Ziba” for “Workandpray” | none — event content, unrelated to the menu |
| 2026-10-07 | video | “ZIBA, BREATHE! … #Workandpray” | none — event content, unrelated to the menu |

**Conclusion:** exactly **one** dish is publicly evidenced — **Smoky Jollof, sold by the litre**
(“Ottis Kitchen signature taste”, order by DM). No prices, no other dishes, no opening hours and
no address are published in the accessible content.

### Source 2 — web search

Public search engines returned no usable results for the business. Nothing was added from them.

### Source 3 — the existing Vercel deployment

`https://ottis-kitchen-concept-mo3j.vercel.app` is a mirror of this same concept build (placeholder
menu, stock gallery), so it contained no additional business data.

### What this means for the menu

Dishes such as fried rice, coconut rice, native rice, pasta, grills, soups and small chops are
**research categories only** — none has been published by Ottis’s Kitchen. Five of them are
shown on the page as a sample line-up at the owner’s request, each tagged “To confirm” so the
site never presents them as confirmed offerings.

### Known discrepancy to confirm

The Facebook page’s phone field shows **+234 810 400 7797**, while its description and the
verified WhatsApp line say **08104007794 (+234 810 400 7794)**. The site uses the verified
**+234 810 400 7794**. Ask the owner which is correct; if 7797 is live too, decide which one
the site should use.

---

## 2. Files

| File | Purpose |
| --- | --- |
| `index.html` | All content and every WhatsApp link |
| `styles.css` | Colours, type, layout, responsive rules |
| `script.js` | Mobile menu, scroll spy, header shadow, reveals, host-badge detection |
| `scripts/fetch-unsplash.mjs` | Build-time Unsplash lookup (reads the key from the environment only) |
| `assets/photos/*.webp` | 11 local, optimised photographs |
| `assets/pattern-food.svg`, `assets/favicon.svg` | Decorative pattern, favicon |
| `artifacts/` | Chat preview JPGs, not part of the site |

Legacy SVGs from the first draft (`hero-dish.svg`, `dish-*.svg`, `about-pot.svg`) are unused.

---

## 3. Unsplash integration (currently dormant)

`scripts/fetch-unsplash.mjs` implements the official Unsplash photo search, with:

- the Access Key read from `process.env.UNSPLASH_ACCESS_KEY` — never written to disk or HTML;
- retry/backoff on HTTP 429 and a clear failure on 401/403;
- rate-limit headers logged;
- the returned `urls.raw` used directly (with imgix parameters for size/format), as the API terms require;
- photographer name, profile link and photo page kept per image;
- the download-tracking endpoint called for every photo integrated.

**It has not been run yet.** `UNSPLASH_ACCESS_KEY` is not present in this workspace’s environment,
so the API returned nothing and no Unsplash photo is on the site. The photography currently in
use is the licensed Wikimedia Commons set below.

To switch the imagery over once the key is available:

```sh
UNSPLASH_ACCESS_KEY=... node scripts/fetch-unsplash.mjs
cat data/photos.json     # pick a photo per dish
```

Then replace the relevant `<img src>` (and `alt`, `width`, `height`) and add the required credit
line, e.g.:

```html
<figure class="unsplash-credit">
  Photo by <a href="https://unsplash.com/@username?utm_source=ottis_kitchen&utm_medium=referral">Name</a>
  on <a href="https://unsplash.com/?utm_source=ottis_kitchen&utm_medium=referral">Unsplash</a>
</figure>
```

Keep the full attribution, including the `utm_*` parameters, and never commit the key.

---

## 4. Photography currently in use

All eleven files are local WebP, downloaded and resized; nothing is hotlinked. Every image is
labelled as a sample and is **not** a photograph of Ottis’s Kitchen’s food.

| Used as | Local file | Subject | Photographer | Licence | Original page |
| --- | --- | --- | --- | --- | --- |
| Hero | `hero-jollof.webp` | Nigerian jollof rice | Kambai Akau | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Nigerian_Jollof_rice_%40Tyap_Wiki_Zaria_Outreach.jpg) |
| Popular card | `jollof-litres.webp` | Crop of the hero photo | Kambai Akau | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | as above |
| Menu card | `jollof-chicken.webp` | Jollof rice and chicken | Count Zugu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Jollof_Rice_and_Chicken.jpg) |
| About | `suya-preparation.webp` | Suya being spiced | Kambai Akau | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Suya_preparation_for_grilling_1.jpg) |
| Gallery | `suya-skewers.webp` | Steak suya | Wikipedianaija | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Steak_Suya.jpg) |
| Gallery | `market-produce.webp` | Tomatoes and onions | Umshushima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Display_of_tomatoes_and_onions.jpg) |
| Gallery | `porridge-yam.webp` | Porridge yam | NiferO | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:A_plate_of_delicious_well_garnished_porridge_yam_ready_to_eat.jpg) |
| Gallery | `chicken-suya.webp` | Chicken suya | Nakandealiyu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Chicken_suya_also_known_as_kebab.jpg) |
| Gallery | `soup-and-swallow.webp` | Tuwon masara and soup | Saalyha Eeman | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:A_plate_of_Tuwon_Masara_and_soup.jpg) |
| Gallery | `cooking-pot.webp` | Cooking pot on fire | Chuks Zilo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:COOKING_POT_ON_FIRE.jpg) |
| *(not used)* | `grilled-plantain.webp` | Grilled plantain — kept in `assets/`, no longer referenced | Mark Bonica | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Grilled_plantain.jpg) |

Credits, licence links and “Resized” notes are shown in the page footer. CC BY-SA 4.0 images are
adapted (resized/cropped) and shared under the same licence.

---

## 5. Menu and WhatsApp ordering

**Confirmed dish:** Smoky Jollof, by the litre — price displayed as “Contact us for pricing”.

**Sample line-up (not confirmed):** Fried Rice, Coconut Rice, Grilled Chicken, Small Chops and
Egusi & Pounded Yam were added at the owner’s request to fill the menu. They are **not**
published by the business, so each carries a “To confirm” tag and the section is labelled
“1 dish confirmed · 5 awaiting confirmation”. Replace or delete any dish the kitchen does not
sell; if it is confirmed, change the tag to `dish-status--ok` / “Confirmed”.

To add a dish once the owner confirms it, duplicate the `<article class="dish-card">` block:

```html
<article class="dish-card reveal">
  <div class="dish-media">
    <img src="assets/photos/your-photo.webp" width="900" height="563" loading="lazy" alt="…" />
    <span class="chip">Sample photo</span>
  </div>
  <div class="dish-body">
    <p class="dish-cat">Rice &amp; jollof</p>
    <h3>Fried rice <span class="dish-unit">per portion</span></h3>
    <p class="dish-desc">Short, factual description.</p>
    <p class="dish-price">₦0,000</p>
    <a class="btn btn--green btn--sm dish-order" href="https://wa.me/2348104007794?text=…">Order on WhatsApp</a>
  </div>
</article>
```

Order links must contain the dish name so the kitchen knows what the customer wants. Current
messages (URL-encoded in `index.html`):

- General: `Hello Ottis’s Kitchen, I’d like to see your current menu and prices and ask about booking.`
- Dish: `Hello Ottis’s Kitchen, I’d like to order a litre of your Smoky Jollof. Could you confirm today’s price, portions and availability?`

All ordering links point to **+234 810 400 7794**. There is no checkout, payment, cart or booking
system — every button only opens WhatsApp.

---

## 6. Sections on the page

1. Hero — smoky jollof by the litre
2. About — what the business publishes about itself
3. Our menu — verified dishes only
4. Popular dishes — the signature litre of jollof
5. Food gallery — labelled sample photography
6. Why choose us — operational facts, not marketing claims
7. Customer feedback — links to Facebook; **no quotes invented**
8. How to order — three steps
9. Contact — WhatsApp and Facebook
10. Footer — social links, photo credits, disclaimers

---

## 7. Still to confirm with the owner

1. **Full menu and categories** — which of the five sample dishes are real, and their names.
2. **Prices and portion sizes** — starting with the price of one litre of jollof.
3. **The phone number** — 08104007794 vs +234 810 400 7797.
4. **Opening hours, address and delivery areas.**
5. **Their own food photos**, with permission to publish, to replace every sample image.
6. **Permission to quote customer reviews**, if testimonials are wanted.

Until those arrive, keep the concept-preview notes, the “Sample photo” labels and the photo credits.

---

## 8. Checks performed

- Chromium at 390, 768 and 1440 px: 6 menu cards, 15 photos loading, 14 credits, no horizontal overflow.
- Every WhatsApp link opens `https://wa.me/2348104007794`; general and dish messages verified decoded.
- No `<form>`, cart, checkout or payment element exists.
- Heading order valid, one `<h1>`, descriptive alt text, buttons ≥46 px, footer not covered by the sticky bar.
- Text contrast audited; over-photo captions sit on a dark gradient overlay.

## 9. Publishing

The site is static, but Freecode Publish runs in Worker mode once a project secret exists
(an `UNSPLASH_ACCESS_KEY` is saved in Project Secrets). `wrangler.jsonc` + `worker/index.js`
therefore provide a minimal static host: the Worker only serves `./dist` through the `ASSETS`
binding and never reads the secret. Keep `dist/` in sync before publishing:

```sh
rm -rf dist && mkdir -p dist && cp index.html styles.css script.js dist/ && cp -r assets dist/
```

## 10. Published copies

- Repository: <https://github.com/michel123-ice/ottis-kitchen-concept> (public)
- GitHub Pages: <https://michel123-ice.github.io/ottis-kitchen-concept/>
- Freecode copy: <https://s-prod-63c43d94-e050-4a19-b37a-7cedf3855e25.freecode.page/> — live, rebuilt via **Publish → Update site**
