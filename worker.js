// Maintenance switch: set vars.MAINTENANCE in wrangler.jsonc to "true" and deploy.
// Static files (images, fonts, JS) skip this worker — see run_worker_first.
export default {
  async fetch(request, env) {
    if (env.MAINTENANCE !== 'true') return env.ASSETS.fetch(request)
    const page = await env.ASSETS.fetch(new URL('/maintenance', request.url))
    return new Response(page.body, {
      status: 503,
      headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '3600', 'cache-control': 'no-store' },
    })
  },
}
