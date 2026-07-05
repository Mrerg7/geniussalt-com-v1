interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'geniussalt.com';

const NOT_FOUND_PATHS = new Set(['/404', '/404.html']);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const normalizedPath = url.pathname.replace(/\/$/, '') || '/';
    if (NOT_FOUND_PATHS.has(normalizedPath)) {
      const assetResponse = await env.ASSETS.fetch(new Request(`${url.origin}/404.html`));
      return new Response(assetResponse.body, {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex',
          'Cache-Control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
