// Haven audit, 28 Nov: before and after pictures for the findings that need his call. "After" is a mock: the
// recommended CSS or text change injected into the live page in the browser only; no site file changes.
// Usage: node site/dev/final-haven/shoot.mjs <base url> <out dir>
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const greenArrow = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="15.68" height="15.84" viewBox="0 0 15.68 15.84"><path d="M4.84 0H10.84V8H15.68L7.84 15.84L0 8H4.84V0Z" fill="#71F949"/></svg>');

const F = [
  // 5: ticker arrows green, per Figma 6464:57538 vector fills (#71F949).
  { id: "05-ticker-arrows", w: 1440, h: 900, at: ".ticker", pad: 200, clip: [0, 180, 1440, 60],
    css: `.ticker__set i { background-image: url("${greenArrow}"); }` },
  // 7: bridge panel in his variable's value, #D2D2DB (Figma 6464:57599 fill).
  { id: "07-bridge-colour", w: 1440, h: 900, at: ".bridge-stack", pad: 0, clip: [0, 0, 1440, 900],
    css: ".bridge { background: #D2D2DB !important; }" },
  // 8: his Figma wording kept, only the two typos and the lower case Confidantes fixed.
  { id: "08-testing-copy", w: 1440, h: 900, at: ".cards-testing", pad: 200, clip: [0, 150, 1440, 260],
    js: () => {
      const b = [...document.querySelectorAll(".cards-testing .tcard__body")];
      b[2].textContent = "Users were concerned that the design did not have enough security details to meet their needs.";
      b[3].textContent = "Users wanted to have more information available that would help them choose between Confidantes.";
    } },
  // 9: the Security body shown at desktop, in the column haven.css already sizes for it (260 x g, 77 px down).
  { id: "09-security-body", w: 1440, h: 900, at: ".security__row", pad: 40, clip: [0, 0, 1440, 760],
    css: "@media (min-width: 1160px) { .security__body { display: block !important; } }" },
  // 11: at 768 the caption moves under the phone at the block's full width (the phone itself is left as built).
  { id: "11-chat-caption-768", w: 768, h: 1024, at: ".cr-block", pad: 40, clip: [0, 0, 768, 1024], settle: true,
    js: () => {
      const block = document.querySelector(".cr-block"), para = document.querySelector(".cr-para");
      const phone = document.querySelector(".cr-phone canvas, .cr-phone img");
      const br = block.getBoundingClientRect(), pr = phone.getBoundingClientRect(), qr = para.getBoundingClientRect();
      const dy = pr.bottom + 32 - qr.top, dx = br.left - qr.left;
      para.style.setProperty("width", br.width + "px", "important");
      para.style.setProperty("translate", `${dx}px ${dy}px`, "important");
    } },
];

const b = await chromium.launch();
for (const f of F) for (const phase of ["before", "after"]) {
  const p = await b.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await p.goto(base + "/haven/", { waitUntil: "networkidle" });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(40); }
  await p.evaluate(([s, pad]) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY - pad); }, [f.at, f.pad]);
  await p.waitForTimeout(1500);
  if (phase === "after") { if (f.css) await p.addStyleTag({ content: f.css }); if (f.js) await p.evaluate(f.js); }
  await p.waitForTimeout(600);
  const [x, y, w, h] = f.clip;
  await p.screenshot({ path: `${out}/${f.id}-${phase}.png`, clip: { x, y, width: Math.min(w, f.w - x), height: Math.min(h, f.h - y) } });
  await p.close();
}
await b.close();
console.log("SHOTS", F.length);
