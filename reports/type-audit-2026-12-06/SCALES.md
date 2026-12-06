# Type scales against the standard ratios, 6 Dec

Sizes at 1440, from `data/`. `scale-fit.mjs` does the fitting.

| | Text sizes (24 and under) | Display sizes | Steps between sizes |
|---|---|---|---|
| His (Figma styles) | 12, 14, 16, 20, 24 | 40, 64, 96, 212 | 1.17, 1.14, 1.25, 1.20, then 1.67, 1.60, 1.50, 2.21 |
| Jon Howell | 10 (caps), 20, 24 | 80 for titles, plus one offs at 40, 44, 60, 72, and 201 | 2.00, 1.20, then uneven |
| Metalab | 12, 16, 20 | 64, 88, 140 | 1.33, 1.25, then 3.20, 1.38, 1.59 |

## Findings

- None of the three follows one modular ratio. Each runs two scales: a small text ramp and a separate display ramp with a big jump between them. That is the normal pro pattern.
- Text ramps are 4px steps, not a ratio. Metalab 12, 16, 20 sits on a major third (1.25) from 16 within 3 percent. His 16, 20, 24 is the same ramp plus 12 and 14 below it. Jon's 20, 24 is a minor third (1.2).
- His display ramp is the most regular of the three: 24, 40, 64, 96 is close to a 1.6 ratio (24 times 1.6 is 38, then 61, then 98). Nearest named scale: the golden ratio (1.618), within about 4 percent. 212 is a one off hero size outside any scale, like Jon's 201.
- His weakest steps are 12 to 14 (1.17) and 14 to 16 (1.14). Under about 1.2 the eye barely sees a different size, which is why 12 caps and 14 lowercase read as near the same. Metalab skips 14 entirely.

## What it suggests for his

1. Keep the display ramp as is and name it: 24, 40, 64, 96 on roughly 1.6. If a size is ever added, take it from that ratio (about 150 between 96 and 212).
2. The text ramp is where to cut. 14 is the size doing the least work. Folding Label/14 C into Label/12 C (already open) and testing card body at 16 would leave 12, 16, 20, 24, which is Metalab's ramp plus his 24.
3. Keep 20 and 24 together: a 1.2 step, the same pair Jon uses.
