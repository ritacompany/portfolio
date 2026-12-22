// One self contained page: node build.mjs <path to tool-defaults/starter/inline.mjs> <out.html>
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const [, , inline, out] = process.argv;
execFileSync("node", [inline, new URL("index.html", import.meta.url).pathname, out], { stdio: "inherit" });
const pic = readFileSync(new URL("assets/below-hero.jpg", import.meta.url)).toString("base64");
writeFileSync(out, readFileSync(out, "utf8").replace("<body>", () => `<body>\n<script>window.BELOW = "data:image/jpeg;base64,${pic}";</script>`));
