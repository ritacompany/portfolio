import { cp, mkdir, rm } from "node:fs/promises";

// `npm run build` (what Vercel runs) copies site/ into dist/. `node scripts/build.mjs public` builds the old
// holding page instead, kept until the real site is live on the domain; see docs/SITE_SETUP.md.
const source = process.argv[2] === "public" ? "public/" : "site/";

const projectRoot = new URL("../", import.meta.url);
const sourceDirectory = new URL(source, projectRoot);
const outputDirectory = new URL("dist/", projectRoot);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
// site/motion-lab/ holds motion work pages and pipeline samples (.claude/motion-rules.md) and
// site/dev/ holds the component sheet and its Figma references. Neither ever ships, and neither does
// Haven's profile scroll study page (linked from nowhere).
const unshipped = ["site/motion-lab", "site/dev", "site/haven/profile-study.html"].map((dir) => new URL(dir, projectRoot).pathname);
await cp(sourceDirectory, outputDirectory, { recursive: true, filter: (from) => !unshipped.some((dir) => from === dir || from.startsWith(dir + "/")) });
