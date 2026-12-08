/**
 * Static host for the Ottis's Kitchen concept site.
 *
 * The site is plain HTML/CSS/JS in ./dist. This Worker only serves those
 * files; it has no database, no checkout and no API routes. The saved
 * UNSPLASH_ACCESS_KEY secret is deliberately NOT read here, so it can never
 * reach the browser.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Canonical: drop the ".html" suffix and trailing "index.html".
    if (url.pathname === "/index.html") {
      url.pathname = "/";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    // Unknown path: serve the single page rather than a bare 404.
    if (request.method === "GET" && (request.headers.get("accept") || "").includes("text/html")) {
      const fallback = await env.ASSETS.fetch(new Request(new URL("/", url), request));
      return new Response(fallback.body, { status: 404, headers: fallback.headers });
    }
    return response;
  },
};
