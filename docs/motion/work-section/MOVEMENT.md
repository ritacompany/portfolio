# How things move in the works section

One rule for all three cards and what stands on them: laptop, square and phone. The numbers live in `prototypes/work-animations/src/rule.js`; `node checks/rule-matches.mjs` there fails if this page and the code disagree.
Status: proposed on 29 December. Chadwick has not said yes yet, so nothing on the live site follows it.

## In one line

Everything sits on one dial: away, rest, met. Moving along the dial always turns the same way and grows the same amount, on the same beat.

| On the dial | Turn, against its resting pose | Size |
|---|---|---|
| Away, not here yet | -9.4° | 86.5% |
| Rest | 0° | 100% |
| Met, the mouse is on the card | +9.4° | 113.5% |

## The numbers

| Name | Value | What it is |
|---|---|---|
| beat | 668 ms | The card's own colour change. All timing is counted in beats |
| turn | 9.4° | Round the upright axis, the same direction for everything |
| grow | 13.5% | Bigger when met, smaller when away |
| sink | 14% | The share of the growth that goes below the line it stands on. The rest goes up |
| gap | 0.25 beats | Between one card, line or letter and the next (167 ms) |
| arrive | 2 beats | How long arriving takes (1336 ms) |

Curves:
- Arriving, answering and leaving: `cubic-bezier(0.25, 1, 0.5, 1)`, the site's `--ease-quart-out`.
- Things that stay in view and travel, such as the line on the screen: `cubic-bezier(0.65, 0, 0.35, 1)`.
- Anything tied to the scroll: `cubic-bezier(0.37, 0, 0.63, 1)`.

## The four moments

- **Arrive.** Away to rest, 2 beats, one card a gap after the other. Words fade in place and never rise.
- **Rest.** Completely still. Nothing loops and nothing draws.
- **Answer the mouse.** Rest to met, 1 beat, starting with the card's colour in the same frame. No delay.
- **Leave.** Back to rest, 1 beat, from wherever it is. It never waits, jumps or starts over.

## For the mouse tool

- Start with the card: the pop up belongs to the same moment, so it begins in the same frame as the colour.
- Use 1 beat (668 ms) and the arriving curve for anything that moves with the card. The cursor's own following is not part of this rule.
- Shrink and grow by 13.5 percent, no more, so the label feels like the objects under it.
- Reversing starts from the current state.
- The pop up covers most of the laptop's screen when the mouse is on the laptop. The screen changes on hover, so a label that sits beside the pointer would leave it visible.

## Opens up

If the section arrives with the scroll, the laptop's lid opens from 6° to its own angle, the square tips up from 78° and the phone from 66°. They reach rest when the card's middle is at 66 percent of the window's height. The dial moves from away to rest over the same scroll. Whatever is in view before anyone scrolls opens by itself in 2.5 beats.

## Less motion and touch

- Less motion: the dial stays at rest and the picture on the screen stays still. The card still changes colour.
- Touch: no hover. The screen plays its idea once, 3 beats after the card has arrived.

## What this changes from today

- The laptop keeps its numbers. They were chosen by feel, so they became the rule.
- The phone tips back 14.4° and grows to 119.4 percent today. It would turn and grow like the laptop.
- The square only grows, by 3.5 percent. It would turn too.
- A laptop's own "Hover: extra turn" and "Hover: size" in the designer are not used when this rule is on.
