// Runs in front of every request on Cloudflare Pages. No password anywhere (his call, 1 Dec).
//
// chadwickfenner.com and www show the holding page site/soon/ on every path while he finishes the site.
// Every other host, chadwick-portfolio.pages.dev included, serves the full site.
// To launch: empty SOON_HOSTS, so the domain serves the full site too.
// Every response carries noindex until he says to open the site to search engines.

const SOON_HOSTS = new Set(["chadwickfenner.com", "www.chadwickfenner.com"]);
const SOON_PAGE = "/soon/";
// Files the holding page needs. Nothing here is portfolio content.
const SOON_FILES = new Set(["/soon/soon.css", "/assets/fonts/satoshi-700.woff2", "/assets/ui/logo.svg", "/robots.txt"]);

const SITE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function withHeaders(response, extra = {}) {
  const out = new Response(response.body, response);
  for (const [name, value] of Object.entries({ ...SITE_HEADERS, ...extra })) out.headers.set(name, value);
  return out;
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  if (!SOON_HOSTS.has(url.hostname)) return withHeaders(await next());

  if (SOON_FILES.has(url.pathname)) return withHeaders(await next());

  const page = await env.ASSETS.fetch(new URL(SOON_PAGE, url));
  return withHeaders(new Response(page.body, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }), { "Cache-Control": "no-cache" });
}
