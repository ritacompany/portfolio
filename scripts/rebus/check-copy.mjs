// Rebus round 1: every one of the 14 tags in his frame (17 Dec screenshot, typed here as he wrote them) is in direction
// B, and the visible copy of the frame and the options page has no em or en dash, no double hyphen and no Oxford
// comma. Prints "rebus copy ok".
import { readFileSync } from "node:fs";
const dir = new URL("../../site/dev/rebus/", import.meta.url);
const frame = readFileSync(new URL("frame.html", dir), "utf8");
const page = readFileSync(new URL("index.html", dir), "utf8");
const TAGS = ["Systems thinker", "Collaborative", "Occasional idiot", "Future-minded", "Cat dad", "Impact-driven",
  "People-focused", "An eye for what's quietly moving the needle", "Nuance-led", "Intentional design",
  "Verbal processor", "A proclivity for pattern recognition", "Homosexual", "The kind of energy that pulls people in"];
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&rsquo;/g, "'").replace(/\s+/g, " ");
const bad = [];
const b = frame.slice(frame.indexOf('class="rb rb-vb"'), frame.indexOf('class="rb rb-vc"'));
const pills = [...b.matchAll(/<li class="rb-pill[^"]*">([^<]+)<\/li>/g)].map((m) => m[1].replace(/&rsquo;/g, "'").toLowerCase());
for (const t of TAGS) if (!pills.includes(t.toLowerCase())) bad.push(`B is missing "${t}"`);
const a = text(frame.slice(frame.indexOf('class="rb rb-va"'), frame.indexOf('class="rb rb-vb"'))).toLowerCase();
for (const t of TAGS) if (!a.includes(t.toLowerCase().replace(/^(an|a|the) /, ""))) bad.push(`A is missing "${t}"`);
// Visible copy: page text plus the reasons written in the script.
const reasons = [...page.matchAll(/'([^']{20,})'/g)].map((m) => m[1]).join(" ");
const all = text(frame) + " " + text(page) + " " + reasons;
if (/[\u2013\u2014]/.test(all)) bad.push("em or en dash in copy");
if (/\s--\s|\w--\w/.test(all)) bad.push("double hyphen in copy");
const oxford = all.match(/\b\w+, \w+(?: \w+)?, and\b/g);
if (oxford) bad.push(`Oxford comma: ${oxford.join(" | ")}`);
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("rebus copy ok");
