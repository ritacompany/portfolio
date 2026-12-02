// Runs reveal-timing.mjs with the given arguments and returns its output.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here = path.dirname(fileURLToPath(import.meta.url));
export const timing = (...args) => execFileSync(process.execPath, [path.join(here, "reveal-timing.mjs"), ...args], { encoding: "utf8", timeout: 240000 });
