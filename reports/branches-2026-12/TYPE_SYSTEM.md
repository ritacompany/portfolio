# Type system: the capitals update (4 Dec)

Source: Desktop 1 (MVP), CS page, section "Branch 1 and 2" (6579:7108). Values come from the text styles
Figma reports on each node, not from screenshots.

## What changed

Three styles changed. Everything else stays as it was.

1. Display/96 is now set in capitals. It carries SELECTED WORKS, ABOUT, the About panel names and
   MONDAI on the collection page. Size, line height and tracking are unchanged (Medium 96, 98 percent,
   -4 percent).
2. The case study title gets a new size, Display/178, in capitals. It keeps the face, line and tracking
   of Display/212 (Regular, 83 percent, -5.5 percent). Capitals run wider, so 178 fills the width 212 used to.
3. Eyebrows and small labels are set in capitals. The section eyebrow becomes Label/16 C (Regular 16,
   132 percent, +2 percent, Neutral/550). The reference labels (01. PROGRESS) step down from Label/14 C to
   Label/12 C. ROLE, AFFILIATE and FOCUS keep Label/12 and gain capitals. The collection label is Label/20 C.

## Roles

Name styles by what they do, with the size as the value. The capitals come from the style, not the text:
the HTML keeps sentence case, so screen readers and later copy edits still work.

| Role | Style | Case | Where it is used |
|---|---|---|---|
| Title | Display/178 | capitals | case study title (FRAMEWORK CS) |
| Display | Display/96 | capitals | section titles on Home, About, the collection name |
| Headline | Heading/40 | sentence | the line under each case study eyebrow |
| Subhead | Heading/24, Heading/20 | sentence | card names, reference names, panel subheads |
| Eyebrow | Label/16 C | capitals | the first line of every case study section |
| Label | Label/12 C, Label/14 C M | capitals | tags, numbered labels, the nav |
| Meta | Label/12 | capitals | ROLE, AFFILIATE, FOCUS |
| Body | Body/16 | sentence | paragraphs |
| Caption | Label/14 | sentence | card descriptions (Tech career navigator) |

## Rules to keep

- Capitals only up to about five words. Past that, all caps gets slow to read, so Display and Title stay on
  short phrases.
- Capitals need different tracking at each end: tighter at display sizes (-4 to -5.5 percent), looser at
  label sizes (+2 to +10 percent). That is already how the styles are set.
- Capitals have no letters that drop below the line, so the display line heights (83 and 98 percent) can stay
  tighter than mixed case would allow.
- Each role has one look. If an eyebrow needs to be bigger on one page, make a new role rather than
  overriding the old one on that page.

## In code

`site/dev/branches/type-caps.css` adds `--display-178`, `--label-16-c` and `--label-20-c` on top of `site/css/tokens.css`, so the shipped site is untouched until you pick a branch. Display/96 stays as it was;
capitals come from `text-transform` in the classes that use it. The framework page's 14 eyebrows all moved to
Label/16 C, not only the two in the example frame, so the page reads as one system.

## Open

- Figma has no named style for the 178 title, the 16 px eyebrow or the 20 px collection label yet. Naming them
  Display/178, Label/16 C and Label/20 C in the library would keep code and Figma in step.
- On the collection page the first card title is 21.88 px and the other two are 20; the build uses 20 for all
  three. "Design systen CS" is built as "Design system CS".
