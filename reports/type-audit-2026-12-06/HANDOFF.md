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
- Satoshi reads lighter as dark on light than light on dark. Is it a known Satoshi trait, and would Plus Jakarta Sans do the same? He is keeping Satoshi for now; a side session can check.
- Body/16 M on Home: my lean is the About paragraph goes to Body/16 (reading text), the short hero lede keeps 16 M. He is undecided.
- Caps at 12 and 14 doing one job (Label/12 C and Label/14 C): fold or keep.
- Body/16 M: keep or fold into Body/16.
- Measure the Mondai case study page the same way before cutting anything.
- Search for an existing type audit tool (resource-sourcing skill) before more custom scripts.

## Next action
Measure the Mondai page with the same browser script (see how data/haven-*.raw.json were made), add it to the plan table, then decide the open items with him.
