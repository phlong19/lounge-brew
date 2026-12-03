import handler from "./.open-next/worker.js";

const imageTypes = new Set(["image/webp", "image/avif", "image/jpeg", "image/png", "image/gif"]);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/_next/image") {
      return handler.fetch(request, env, ctx);
    }

    // The OpenNext optimizer validates the source, width and quality. Normalize
    // the two negotiated variants so different browser Accept headers share a cache.
    const parameters = ["url", "w", "q"];
    if (url.searchParams.size !== parameters.length || parameters.some(name => url.searchParams.getAll(name).length !== 1)) {
      return handler.fetch(request, env, ctx);
    }
    const accept = request.headers.get("Accept")?.includes("image/webp") ? "image/webp" : "*/*";
    url.searchParams.sort();
    const imageRequest = new Request(url, { headers: { Accept: accept } });
    const key = new URL(url);
    key.searchParams.set("variant", accept === "image/webp" ? "webp-v1" : "original-v1");
    const cache = caches.default;
    const cached = await cache.match(key.href);
    if (cached) {
      const result = new Response(cached.body, cached);
      result.headers.set("Cache-Status", "trixie-images; hit");
      return result;
    }

    const response = await handler.fetch(imageRequest, env, ctx);
    if (response.status !== 200 || !imageTypes.has(response.headers.get("Content-Type"))) {
      return response;
    }
    const result = new Response(response.body, response);
    result.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
    const entry = result.clone();
    result.headers.set("Cache-Status", "trixie-images; fwd=uri-miss");
    ctx.waitUntil(cache.put(key.href, entry).catch(() => undefined));
    return result;
  },

  async scheduled(_event, env, ctx) {
    if (!env.CRON_SECRET) {
      throw new Error("Media cleanup requires the CRON_SECRET Worker secret");
    }

    const request = new Request("https://lounge-brew.internal/api/cron/media-cleanup", {
      headers: { Authorization: `Bearer ${env.CRON_SECRET}` },
    });
    const response = await handler.fetch(request, env, ctx);

    if (!response.ok) {
      throw new Error(`Media cleanup failed (HTTP ${response.status})`);
    }
  },
};
