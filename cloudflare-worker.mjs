import handler from "./.open-next/worker.js";

export default {
  fetch: handler.fetch,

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
