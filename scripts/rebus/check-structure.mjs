// Rebus round 1: the options page and its frame hold exactly three directions, A, B and C, each with markup and CSS.
// Prints "rebus structure ok".
import { readFileSync } from "node:fs";
const dir = new URL("../../site/dev/rebus/", import.meta.url);
const frame = readFileSync(new URL("frame.html", dir), "utf8");
const css = readFileSync(new URL("rebus.css", dir), "utf8");
const page = readFileSync(new URL("index.html", dir), "utf8");
const bad = [];
const sections = [...frame.matchAll(/<section class="rb rb-v([a-z])"/g)].map((m) => m[1]);
if (sections.join("") !== "abc") bad.push(`frame sections are "${sections.join("")}", want "abc"`);
for (const v of "abc") {
  if (!new RegExp(`\\.rb-v${v}\\b`).test(css)) bad.push(`no CSS for .rb-v${v}`);
  if (!page.includes(`data-o="${v}"`)) bad.push(`no tab for ${v}`);
  if (!new RegExp(`\\b${v}: \\{ name:`).test(page)) bad.push(`no reasons for ${v}`);
}
const tabs = [...page.matchAll(/data-o="([a-z])"/g)].length;
if (tabs !== 3) bad.push(`${tabs} option tabs, want 3`);
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("rebus structure ok");
