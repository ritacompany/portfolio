// The lead brief carries every section a lead needs to delegate without asking him to explain the project.
import { readFileSync } from "node:fs";
const t = readFileSync(new URL("./LEAD_BRIEF.md", import.meta.url), "utf8");
const need = ["## Your job", "## Read first", "## Where things stand", "## What is in scope", "## What is out of scope",
  "## His Figma", "## How to run the pass", "create_session", "source_revision", "playwright@1.63.0", "site review rule",
  "send_message", "review board", "scroll timing", "mondai-collection-v2", "nothing runs unasked"];
const miss = need.filter((s) => !t.includes(s));
const prose = t.replace(/`[^`]*`/g, "");
const dash = new RegExp("[\\u2013\\u2014]|" + "-".repeat(2)).test(prose.split("\n").filter((l) => !/^[\s|:-]+$/.test(l)).join("\n"));
if (miss.length || dash) { console.log("BRIEF_INCOMPLETE", miss.join(", "), dash ? "dash" : ""); process.exit(1); }
console.log("BRIEF_OK");
