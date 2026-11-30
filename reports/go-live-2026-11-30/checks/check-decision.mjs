// G1: DECISION.md names the host, links every claim to the vendor's own page, and records the claim check.
import { readFileSync } from "node:fs";
const text = readFileSync(new URL("../DECISION.md", import.meta.url), "utf8");
const problems = [];
if (!/^## The pick: Cloudflare Pages/m.test(text)) problems.push("no host named in a 'The pick' heading");
const rows = text.split("\n").filter((l) => /^\| C\d+ \|/.test(l));
if (rows.length < 12) problems.push(`expected 12 claim rows, found ${rows.length}`);
for (const row of rows) if (!/https:\/\/(vercel\.com|www\.cloudflare\.com|developers\.cloudflare\.com)\//.test(row)) problems.push(`claim without a vendor link: ${row.slice(0, 60)}`);
const check = text.split("## Claim check")[1] || "";
if (!/C1 to C12: all CONFIRMED/.test(check) || /Pending/.test(check)) problems.push("claim check not recorded as done");
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`DECISION_OK: host named, ${rows.length} claims each linked to the vendor, independent claim check recorded`);
