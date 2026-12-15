# Type scales against the standard ratios, 6 Dec

Sizes at 1440, from `data/`. `scale-fit.mjs` does the fitting.

| | Text sizes (24 and under) | Display sizes | Steps between sizes |
|---|---|---|---|
| His (Figma styles) | 12, 14, 16, 20, 24 | 40, 64, 96, 212 | 1.17, 1.14, 1.25, 1.20, then 1.67, 1.60, 1.50, 2.21 |
| Jon Howell | 10 (caps), 20, 24 | 80 for titles, plus one offs at 40, 44, 60, 72, and 201 | 2.00, 1.20, then uneven |
| Metalab | 12, 16, 20 | 64, 88, 140 | 1.33, 1.25, then 3.20, 1.38, 1.59 |

## How close each one is to a single ratio

Each ramp fitted to the one ratio that suits it best (`scale-fit.mjs`). "Off" is how far the real sizes sit from that ratio's ideal sizes.

| Ramp | Best ratio | Nearest named scale | Average off | Worst off |
|---|---|---|---|---|
| His text 12, 14, 16, 20, 24 | 1.19 | minor third (1.2) | 1.7% | 4.1% |
| His display 24, 40, 64, 96 | 1.59 | golden ratio (1.618) | 2.6% | 3.0% |
| His display with 212 | 1.69 | major sixth | 7.1% | 13.8% |
| Metalab text 12, 16, 20 | 1.29 | major third (1.25) | 1.4% | 2.2% |
| Metalab display 64, 88, 140 | 1.48 | perfect fifth (1.5) | 3.2% | 4.7% |
| Metalab 20 into 64 | 3.2 jump | none | | |
| Jon text 20, 24 | 1.20 | minor third | 0% | 0% |
| Jon display 24 to 80 | 1.26 | none really | 8.0% | 14.5% |

## Findings

- His system is the closest to a scale of the three: text on a minor third, display on the golden ratio, both within about 3 percent. Metalab is as tight inside each ramp but leaps 3.2 times from 20 to 64. Jon's display sizes are page one offs that fit no ratio.
- 14 is on his text scale. Cutting it is a question of whether 12 and 14 read as different sizes (a 1.17 step), not of scale fit. Without 14 the fit gets slightly worse (2.6 percent).
- 212 is the only size off any scale. On the golden ratio from 24 the sizes after 96 are about 160 and 260.

## What it suggests for his

1. Write the system down as two ratios: text 1.2 from 16, display 1.6 from 24. Any new size comes from those.
2. 96 is his furthest display size from its ideal (about 99). Not worth changing.
3. 212 is a deliberate one off for the title. Leave it or move it to 260 on scale; that is taste.
