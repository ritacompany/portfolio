# Concept animator

An editor for the animated concept diagrams in CS3. One concept per tab; every aspect of a concept sits on a control;
the preview is the same player that every exported snippet carries, so what plays here is what plays on the page.

Open `dist/concept-animator.html` in a browser (it is one self contained file), or the private page at
https://claude.ai/artifact/DeTLb9qANkGb8YNEjSKQvk (concepts save in the browser that opens it).

## What it does

- **Tabs.** Each tab is one concept animation. New concept adds a Flow, a Cycle or a Hub. The dots on the open tab
  rename, duplicate, reset or delete it (delete asks for a second click). Double click a tab to rename it.
- **Nodes.** The left list holds the open concept's nodes. Pick one (or click it in the preview) and the Node tab
  edits its title, detail line, step, icon, badge, look (plain, emphasis or pending), placeholder lines, height and
  spacing, and moves, duplicates or deletes it.
- **Look.** Every concept opens on the case study page's own black (his pick, 19 Dec) with Mondai's colours on top;
  Mondai's green black is a second theme, and "Both dark versions" plays the two side by side. The colours are Mondai's colour roles (read from the Mondai repo's generated roles,
  `mondai/kit/COLOUR-ROLES.md`), green as the one accent, magenta for the person. Type is Satoshi (his ask, 19 Dec), with
  titles, flags and the step counter in capitals; exports load it from Fontshare. Each colour control offers the Mondai roles
  by name, with a free colour as the fallback. The reference light look stays as a third theme to compare.
- **Story.** A concept is a short visual story. Its nodes arrive step by step, then beats play in order, each with
  one sentence for the step bar. The Story tab adds any of the ten storytelling devices from the motion study as a
  beat with its own controls: start faint, wrong then right, a sweep that reads, a dot that carries work, the person
  arrives, one heavy shape, pulse to tie, quiet running process, rest then retell and pace to be read. It also holds
  the story in one paragraph (the picture's text for screen readers) and the arrival sentences. The reference page is
  a source of visual language only: nothing here maps onto how CS3 is ordered.
- **Presets.** The five step framework preset is measured from the reference diagram with neutral labels; three
  story presets carry the style of its other diagrams (a check reads a surface, work moves and comes back, one
  decision with four outcomes), also with neutral labels. Save this
  as a preset keeps the open concept; a preset opens in a new tab.
- **Controls.** Design: layout, nodes, connectors, labels, colours (as tokens) and the phone version. Motion: how
  nodes arrive, how lines draw, the order and trigger, and the step bar. Every number has a slider, a typed field and
  a label you can drag. A control only shows while it does something.
- **Timeline.** Play, pause, replay, step back and forward, and a scrub bar with a tick at every step. Space plays,
  the arrow keys step.
- **Reduced motion.** With the system setting on, the editor rests on the finished drawing; the switch in the view
  bar previews it either way. Exported snippets show the finished drawing to anyone with reduced motion on.
- **Saving and hand back.** Everything saves in the browser as you go. Send back gives the values as text plus the
  exact JSON, with a copy button. Copy HTML and CSS gives a snippet for the case study page (markup in its finished
  state, its data, the shared styles and the player), the CSS on its own, or a standalone page.

## Files

- `player.js`: draws a scene and plays it as a pure function of time. The export inlines this file.
- `schema.js`: the parameter model (`CA.FIELDS`), the animation types (`CA.TYPES`) with their layouts, the presets
  and `toData`, which turns a concept into what the player reads.
- `app.js`, `app.css`, `index.html`: the editor, built on the tool-defaults starter (`tool.css`, `tool.js`, `fonts/`).
- `dist/concept-animator.html`: the single file, made with the starter's `inline.mjs`.
- `check/`: the gate checks listed in `GATES.md`.
- `STYLE.md`: the motion model and what was taken from the reference.

## Extending it

- A new control is one entry in `CA.FIELDS` in `schema.js`; the panel, autosave and send back pick it up. Give it
  `only` for the types it applies to and `when` to hide it while it would do nothing.
- A new animation type is one entry in `CA.TYPES` with a `layout` that returns a scene; it appears in the New concept
  menu by itself.
- Measured values from the motion and organization studies go in as `def` values or as presets.

## Rebuild and check

```
node <harness>/skills/tool-defaults/starter/inline.mjs index.html dist/concept-animator.html
node check/tool-check.mjs
node check/click-all.mjs dist/concept-animator.html
node check/flows.mjs dist/concept-animator.html
node check/measure.mjs
node check/clean-room.mjs
```
