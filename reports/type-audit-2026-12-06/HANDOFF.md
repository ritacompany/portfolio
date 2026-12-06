# Type system audit: where it stopped (6 Dec)

Read this, then `HAVEN_TYPE_PLAN.md`. The published comparison page (Figma styles, Haven, Jon Howell, Metalab) is https://claude.ai/artifact/Wvre4WoRyUtXQrwkHjjfsy and is built from `data/` by `build-page.mjs`.

## Settled (his calls)
- Matching a style uses size, weight and case only. Letter spacing is tuned by hand and never counts.
- Out of the system: data numbers, phone mockups, the Contact button and the Learn more cursor.
- KEY INSIGHTS ticker moved to Label/12 C (PR #100).
- Bridge line built as Heading/40 at 500 plus a 0.45px stroke, three fixed rows, 3 word minimum per line (PR #100). Heading/64 is now unused on Haven.
- Plan, not built: end captions to Body/16 M, source links and Mondai card links to Label/14 C M.

## Found on 6 Dec
- Body/20 is used nowhere in the built site (only defined in tokens.css). Candidate to drop.
- Body/16 M is used on Home (hero lede, About body) and on Haven (flow diagram boxes, end captions).
- Label/14 C M was made 22 Nov for the nav links, on black.
- Every bold (700) left on Haven is dark text on a light background: the bridge line, the end captions and the source links. That is the light background weight fix (dark on light reads thinner, docs/SITE_BUILD_PLAN.md). The code already has a second fix, a hairline text stroke (components.css), so the bold may no longer be needed.
- 20 and 24: Heading/20 is eyebrows, card titles, step numbers and the footer "currently living in" line. Heading/24 is flow titles, two statement lines and the footer links. He likes the hierarchy between them; Jon Howell uses the same 20 and 24 pair. Undecided until the other systems are compared.

## Open
- Later, not now (his call): Satoshi reads lighter as dark on light. Known trait? Would Plus Jakarta Sans do better? Keeping Satoshi.
- Caps at 12 and 14 doing one job (Label/12 C and Label/14 C): fold or keep.
- Body/16 M: Home About on phone moved to Body/16 (6 Dec). Hero lede left as is for now; Haven flow boxes and end captions still use it.
- Measure the Mondai case study page the same way before cutting anything.
- Search for an existing type audit tool (resource-sourcing skill) before more custom scripts.

## Scales and labels (6 Dec, late)
- `SCALES.md`: his text is on a minor third, display on about 1.6; closest to a scale of the three. Display matters less (his view).
- `LABELS.md`: proposed label rule (caps is a tag, 500 is a link), drops Label/14 C. Waiting on his call, including data card titles.

## Next action
Measure the Mondai page with the same browser script (see how data/haven-*.raw.json were made), add it to the plan table, then decide the open items with him.
