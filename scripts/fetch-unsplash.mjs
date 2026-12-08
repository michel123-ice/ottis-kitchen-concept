#!/usr/bin/env node
/**
 * Build-time Unsplash lookup for the Ottis's Kitchen concept site.
 *
 * The Unsplash Access Key is read from the environment only. It is never
 * written to disk, never inlined into HTML, and this script is not shipped
 * to the browser.
 *
 *   UNSPLASH_ACCESS_KEY=... node scripts/fetch-unsplash.mjs
 *
 * Output: data/photos.json
 *   { query: [ { id, description, alt, url, thumb, width, height,
 *                color, credit: { name, username, profile, photo } } ] }
 *
 * Unsplash API guidelines followed here:
 *  - image URLs come straight from the API (`urls.raw` plus imgix params)
 *  - the download-tracking endpoint is called for every photo we integrate
 *  - photographer name, profile link and photo link are all retained
 */

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) {
  console.error(
    "UNSPLASH_ACCESS_KEY is not set. Add it to the environment, then re-run.\n" +
      "It is read from process.env only and never written to the project."
  );
  process.exit(1);
}

const API = "https://api.unsplash.com";
const OUT = resolve(process.cwd(), "data/photos.json");

/** Search terms. Only dishes the business has published are looked up. */
const QUERIES = (process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "nigerian jollof rice",
      "jollof rice chicken",
      "smoky jollof rice party",
      "nigerian food catering tray",
      "nigerian cooking pot kitchen",
    ]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, { retries = 3 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(API + path, {
      headers: {
        Authorization: `Client-ID ${KEY}`,
        "Accept-Version": "v1",
        "Accept-Language": "en",
      },
    });

    const remaining = res.headers.get("x-ratelimit-remaining");
    if (remaining !== null) console.error(`   rate limit remaining: ${remaining}`);

    if (res.status === 403 || res.status === 401) {
      const body = await res.text();
      throw new Error(`Unsplash rejected the key (${res.status}): ${body.slice(0, 200)}`);
    }
    if (res.status === 429) {
      const wait = 5000 * (attempt + 1);
      console.error(`   rate limited, waiting ${wait} ms`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Unsplash ${res.status} for ${path}: ${body.slice(0, 200)}`);
    }
    return res.json();
  }
  throw new Error(`Unsplash kept rate limiting ${path}`);
}

/** Record the download as required by the API terms. */
async function trackDownload(photo) {
  const loc = photo.links?.download_location;
  if (!loc) return false;
  try {
    const res = await fetch(loc, {
      headers: { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" },
    });
    return res.ok;
  } catch {
    return false;
  }
}

function shape(photo, query) {
  const u = photo.urls || {};
  const credit = photo.user || {};
  return {
    query,
    id: photo.id,
    description: (photo.description || photo.alt_description || "").trim(),
    alt: (photo.alt_description || photo.description || "").trim(),
    width: photo.width,
    height: photo.height,
    color: photo.color || null,
    // Hotlinked per Unsplash guidelines; imgix params keep it fast.
    url: `${u.raw}&w=1200&q=80&fm=webp&fit=crop`,
    card: `${u.raw}&w=700&h=520&q=78&fm=webp&fit=crop`,
    thumb: `${u.raw}&w=160&h=160&q=70&fm=webp&fit=crop`,
    credit: {
      name: credit.name || "Unsplash contributor",
      username: credit.username || null,
      profile: credit.links?.html || "https://unsplash.com",
      photo: photo.links?.html || "https://unsplash.com",
    },
    likes: photo.likes ?? null,
  };
}

const out = {};
let tracked = 0;

for (const query of QUERIES) {
  console.error(`search: ${query}`);
  const data = await api(
    `/search/photos?query=${encodeURIComponent(query)}` +
      "&per_page=6&orientation=landscape&content_filter=high&order_by=relevant"
  );

  const seen = new Set();
  const rows = [];
  for (const photo of data.results || []) {
    if (!photo?.urls?.raw || seen.has(photo.id)) continue;
    seen.add(photo.id);
    // Skip photos already used under another query.
    if (Object.values(out).flat().some((p) => p.id === photo.id)) continue;
    rows.push(shape(photo, query));
  }
  out[query] = rows;
  console.error(`   ${rows.length} unique results`);
  await sleep(600);
}

// Track downloads for every photo we actually integrate.
for (const [query, rows] of Object.entries(out)) {
  for (const row of rows) {
    const ok = await trackDownload({
      links: { download_location: `https://api.unsplash.com/photos/${row.id}/download` },
    });
    if (ok) tracked++;
    await sleep(250);
  }
}

await mkdir(dirname(OUT), { recursive: true });
await writeFile(
  OUT,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      attribution: "Photos provided by Unsplash. Photographer credited per photo.",
      downloadTracking: `${tracked} download events recorded`,
      queries: out,
    },
    null,
    2
  )
);

const total = Object.values(out).reduce((n, rows) => n + rows.length, 0);
console.log(`wrote ${OUT} — ${total} photos across ${Object.keys(out).length} queries`);
