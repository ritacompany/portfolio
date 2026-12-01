// Password gate for the whole site, run by Cloudflare Pages in front of every request (static files
// included). The password lives only in the Pages project's secret GATE_PASSWORD, set in the Cloudflare
// dashboard; it is never in this repo. Without that secret every request gets a 503, so a missing
// setting can never leave the site open.
//
// Flow: no valid cookie, so any path returns the gate page (site/gate/index.html) with status 401.
// The form posts to /__gate; the right password sets a signed cookie for 30 days and sends the visitor
// back to the page they asked for. The cookie is an expiry time signed with HMAC SHA-256 keyed by the
// password, so changing the password signs everyone out.
//
// Preview address left open (his call, 30 Nov): requests to the project's own pages.dev address skip the
// password while he finishes the site there. chadwickfenner.com and every other host stay locked. The
// noindex headers still apply on pages.dev. To lock pages.dev again, empty OPEN_HOSTS.

const COOKIE = "cf_gate";
const MAX_AGE = 60 * 60 * 24 * 30;
const GATE_PAGE = "/gate/";
const LOGIN = "/__gate";

// Paths the gate page itself needs before anyone is signed in. Nothing here is portfolio content.
const OPEN_PREFIXES = ["/gate/"];
const OPEN_PATHS = new Set([
  "/robots.txt",
  "/assets/ui/logo.svg",
  "/assets/fonts/satoshi-400.woff2",
  "/assets/fonts/satoshi-500.woff2",
  "/assets/fonts/satoshi-700.woff2",
]);

const SITE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const OPEN_HOSTS = new Set(["chadwick-portfolio.pages.dev"]);

const encoder = new TextEncoder();

async function sign(secret, message) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Compares two strings without stopping at the first difference.
function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function passwordMatches(secret, attempt) {
  // Hash both sides first so the comparison takes the same time whatever the attempt's length.
  const [expected, given] = await Promise.all([sign("gate-compare", secret), sign("gate-compare", attempt)]);
  return sameText(expected, given);
}

async function makeCookie(secret) {
  const expires = Math.floor(Date.now() / 1000) + MAX_AGE;
  return `${expires}.${await sign(secret, `v1.${expires}`)}`;
}

async function cookieIsValid(secret, request) {
  const header = request.headers.get("Cookie") || "";
  const match = header.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return false;
  const [expires, signature] = match[1].split(".");
  if (!/^\d+$/.test(expires || "") || !signature) return false;
  if (Number(expires) < Date.now() / 1000) return false;
  return sameText(signature, await sign(secret, `v1.${expires}`));
}

// Only same site paths, so the form cannot be used to bounce someone to another website.
function safeNext(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/";
  if (value.startsWith(LOGIN)) return "/";
  return value;
}

function withHeaders(response, extra = {}) {
  const out = new Response(response.body, response);
  for (const [name, value] of Object.entries({ ...SITE_HEADERS, ...extra })) out.headers.set(name, value);
  return out;
}

async function gatePage(context, next, wrong) {
  const page = await context.env.ASSETS.fetch(new URL(GATE_PAGE, context.request.url));
  const rewriter = new HTMLRewriter()
    .on('input[name="next"]', { element(el) { el.setAttribute("value", next); } });
  if (wrong) {
    rewriter
      .on("[data-gate-error]", { element(el) { el.removeAttribute("hidden"); } })
      .on("[data-gate-form]", { element(el) { el.setAttribute("data-state", "wrong"); } })
      .on('input[name="password"]', { element(el) { el.setAttribute("aria-invalid", "true"); } });
  }
  const html = rewriter.transform(new Response(page.body, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
  return withHeaders(new Response(html.body, { status: 401, headers: html.headers }), { "Cache-Control": "no-store" });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const secret = env.GATE_PASSWORD;

  if (OPEN_HOSTS.has(url.hostname)) {
    return withHeaders(await next());
  }

  if (!secret) {
    return withHeaders(new Response("This site is not set up yet.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }));
  }

  if (OPEN_PATHS.has(url.pathname) || OPEN_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
    return withHeaders(await next());
  }

  if (url.pathname === LOGIN) {
    if (request.method !== "POST") return withHeaders(Response.redirect(new URL("/", url), 303));
    let form;
    try { form = await request.formData(); } catch { form = new FormData(); }
    const attempt = form.get("password");
    const target = safeNext(form.get("next"));
    if (typeof attempt === "string" && attempt.length > 0 && attempt.length <= 512 && await passwordMatches(secret, attempt)) {
      const cookie = `${COOKIE}=${await makeCookie(secret)}; Max-Age=${MAX_AGE}; Path=/; HttpOnly; Secure; SameSite=Lax`;
      return withHeaders(new Response(null, { status: 303, headers: { Location: target } }), { "Set-Cookie": cookie, "Cache-Control": "no-store" });
    }
    return gatePage(context, target, true);
  }

  if (await cookieIsValid(secret, request)) {
    // Gated content must never sit in a shared cache, only in his own browser.
    return withHeaders(await next(), { "Cache-Control": "private, max-age=0, must-revalidate" });
  }

  return gatePage(context, safeNext(url.pathname + url.search), false);
}
