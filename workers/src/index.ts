/**
 * Cloudflare Workers - API Proxy
 *
 * Proxies /api/* requests to the backend server.
 * This avoids CORS issues and hides the backend IP from the client.
 *
 * Environment variable:
 *   BACKEND_URL  e.g. http://43.206.56.125:80
 */

const BACKEND_URL = (typeof process !== 'undefined' && process.env?.BACKEND_URL)
    ?? 'http://43.206.56.125:80';

export default {
    async fetch(request: Request, env: { BACKEND_URL?: string }): Promise<Response> {
        const url = new URL(request.url);

        // Only proxy /api/* paths
        if (!url.pathname.startsWith('/api/')) {
            return new Response('Not found', { status: 404 });
        }

        const backendBase = env.BACKEND_URL ?? BACKEND_URL;
        const targetUrl = backendBase + url.pathname + url.search;

        // Forward the request
        const proxied = new Request(targetUrl, {
            method: request.method,
            headers: request.headers,
            body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
        });

        const response = await fetch(proxied);

        // Add CORS headers so the browser can talk to the Worker
        const headers = new Headers(response.headers);
        headers.set('Access-Control-Allow-Origin', '*');
        headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers,
        });
    },
} satisfies ExportedHandler<{ BACKEND_URL?: string }>;
