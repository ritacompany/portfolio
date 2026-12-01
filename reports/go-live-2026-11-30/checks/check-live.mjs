// G7, G8 and the live half of G2 and G5 (coming soon since 1 Dec), run against the real domain after the DNS switch.
//   node reports/go-live-2026-11-30/checks/check-live.mjs email -> EMAIL_RECORDS_UNCHANGED (G8)
//   node reports/go-live-2026-11-30/checks/check-live.mjs site  -> LIVE_SOON_OK (G7, live G2 and G5)
// DNS answers come from Google's public resolver over HTTPS, the same source as the 30 Nov baseline.
const domain = "chadwickfenner.com";
const mode = process.argv[2];
const problems = [];

async function dns(name, type) {
  const res = await fetch(`https://dns.google/resolve?name=${name}&type=${type}`);
  const json = await res.json();
  return (json.Answer || []).filter((a) => a.type === { A: 1, CNAME: 5, MX: 15, TXT: 16 }[type]).map((a) => a.data.replace(/^"|"$/g, "").replace(/\.$/, ""));
}

// 30 Nov baseline, BRIEF.md item 4 (checked against Google DNS that day).
const MX = ["10 aspmx.l.google.com", "20 alt1.aspmx.l.google.com", "30 alt2.aspmx.l.google.com", "40 alt3.aspmx.l.google.com", "50 alt4.aspmx.l.google.com"];
const TXT = [/^v=spf1 include:_spf\.google\.com ~all$/, /^google-site-verification=/];

if (mode === "email") {
  const mx = (await dns(domain, "MX")).sort();
  if (JSON.stringify(mx) !== JSON.stringify([...MX].sort())) problems.push(`MX changed: ${mx.join(" | ") || "none"}`);
  const txt = await dns(domain, "TXT");
  for (const want of TXT) if (!txt.some((t) => want.test(t))) problems.push(`TXT missing ${want}`);
  if (txt.length < 2) problems.push(`expected at least two TXT records, found ${txt.length}`);
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log(`EMAIL_RECORDS_UNCHANGED: 5 Google MX records and ${txt.length} TXT records (SPF and site verification) match 30 Nov`);
}

if (mode === "site") {
  for (const host of [domain, `www.${domain}`]) {
    const a = await dns(host, "A");
    if (a.some((ip) => ip.startsWith("31.43.16"))) problems.push(`${host} still points at Framer (${a.join(", ")})`);
    let res;
    try { res = await fetch(`https://${host}/`, { redirect: "manual" }); } catch (e) { problems.push(`${host}: HTTPS failed (${e.cause?.code || e.message})`); continue; }
    const body = await res.text();
    if (res.status !== 200 || !body.includes("Coming soon.")) problems.push(`${host}: expected the Coming soon page (200), got ${res.status}`);
    if (!/cloudflare/i.test(res.headers.get("server") || "")) problems.push(`${host}: not served by Cloudflare (server: ${res.headers.get("server")})`);
    if (!/noindex/.test(res.headers.get("x-robots-tag") || "")) problems.push(`${host}: no noindex header`);
    for (const path of ["/haven", "/mondai", "/mondai/framework"]) {
      const r = await fetch(`https://${host}${path}`, { redirect: "manual" });
      if (!(await r.text()).includes("Coming soon.")) problems.push(`${host}${path}: expected the Coming soon page, got ${r.status}`);
    }
    const robots = await (await fetch(`https://${host}/robots.txt`)).text();
    if (!/Disallow:\s*\/\s*$/m.test(robots)) problems.push(`${host}: robots.txt does not disallow everything`);
  }
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log("LIVE_SOON_OK: apex and www on Cloudflare over HTTPS, every path shows Coming soon, noindex header, robots disallow");
}
if (!["email", "site"].includes(mode)) { console.error("mode: email | site"); process.exit(2); }
