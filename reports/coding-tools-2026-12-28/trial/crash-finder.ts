// Bombadil's own rules and clicks, without the reloads that never let this slow page finish loading, plus random clicks and common keys on the drawing
import { extract, actions, weighted, getFingerprint } from "@antithesishq/bombadil/browser";
import { clicks, inputs } from "@antithesishq/bombadil/browser/defaults/actions";
export { noUncaughtExceptions, noUnhandledPromiseRejections, noConsoleErrors, noHttpErrorCodes } from "@antithesishq/bombadil/browser/defaults/properties";
const ready = extract((s) => !!s.document.querySelector("#handback"));
const canvas = extract((s) => { const c = s.document.querySelector("canvas"); if (!c) return null; const r = c.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, f: getFingerprint(c) }; });
const draw = actions(() => canvas.current ? [{ Click: { fingerprint: canvas.current.f, point: { x: [canvas.current.l + 80, canvas.current.r - 300], y: [canvas.current.t + 120, canvas.current.b - 40] } } }] : []);
const keys = actions(() => [{ PressKey: { code: 71, ctrl: true } }, { PressKey: { code: 90, ctrl: true } }, { PressKey: { code: 68, ctrl: true } }, { PressKey: { code: 71, shift: true } }, { PressKey: { code: 38 } }, { PressKey: { code: 46 } }] as any);
export const use = weighted([[1, actions(() => ["Wait"] as any)], [60, clicks.when(() => ready.current)], [20, inputs.when(() => ready.current)], [40, draw.when(() => ready.current)], [25, keys.when(() => ready.current)]]);
