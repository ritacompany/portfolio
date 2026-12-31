# How things move in the works section

One rule for all three cards and the objects on them: laptop, square and phone. The numbers live in `prototypes/work-animations/src/rule.js`; `node checks/rule-matches.mjs` there fails if this page and the code disagree.
Status: proposed on 29 December. Chadwick's favourite turn is the turntable ("The turntable is great"). Parked the same day: "thanks we will keep these for later i actually currently liek wht i have". Taken up again the same evening with Flick. Chadwick calls it "really good". It has not been put on the site, so nothing on the live site follows this.
The motion belongs to the objects. The picture on the laptop's screen is not part of it: Chadwick has their own plans for the screen.

## In one line

The three objects turn together on one clock. The mouse brings the one under it round to face you, and it grows. When the mouse goes, the object turns on.

## The turn

Three kinds to choose from. Each goes round the object's own middle, which stays in one place on the card. The objects float, so nothing may look like a floor.

- **End over end.** Round the axis that runs left to right through the object, 360°. Scrolling down makes its front travel up.
- **Turntable.** Round the axis that runs up through the object, 360°.
- **Sway.** 20° to each side and 9° forward and back, with 7 pixels up and down. It never goes all the way round.

| Name | Value | What it is |
|---|---|---|
| lap | 14 s | Once all the way round. A sway takes 60 percent of that. In the works section tool it is the speed in the middle of the window, from version 12 |
| linger | 0.5 | How much longer it faces you than it shows its back. 0 is an even speed, and where the works section tool starts from version 13: above 0 each object slows at its own moment, so three side by side look out of step |
| behind | 0.04 turns | How far each object follows the one before it |
| behindEdge | 30 | A thin light from above while a dark laptop's back is to you. It draws the lid's outline and the line on it. Only while the laptop is upright, so not end over end |
| behindLight | 2.6 | How much more light a dark laptop gets while its back is to you, so a black lid never disappears on a black card. Light laptops get none |

## What scrolling does

Chadwick's direction, 29 December, after feeling the first four: "the drive feels cool [...] it's like flicking [...] But I still want it to like rotate softly before that, not just like freeze in place". That is Flick. The others stay as other ideas. Each works with any turn.

- **Flick.** It turns softly by itself and slows down while the cards are in the middle of the window. The scroll's own speed spins it at once. When the page slows down the spin runs on, dies away and leaves the soft turn going the same way.

  In the works section tool, from version 11, that happens only as the cards come in and leave, always the same way round. In view the scroll leaves the soft turn alone. Chadwick, 29 December: "if you scroll in or out, then you get that like driven by speed moment".

- **Nothing.** It turns by itself.
- **Pushes it.** It turns by itself. One window of scrolling adds 0.8 turns, spread over about two seconds. Scrolling up sends it the other way and it keeps going that way.
- **Drives it.** One window of scrolling is one turn (`drive`). It stops when you stop.
- **Brings it to rest.** It comes in with its back to you, makes half a turn and stops facing you when the card is 6 percent of the window below the middle. It starts to turn away again 24 percent above it.

| Name | Value | What it is |
|---|---|---|
| drive | 1 | Turns in one window of scrolling when the scroll drives or flicks it |
| calm | 50% | Flick: how much slower the soft turn is with the cards in the middle. It is back to full speed 55 percent of a window away |
| coast | 0.5 s | Flick: how long a spin runs on. After this long about a third of it is left |
| rest | 0.56 | How much of a window the half turn takes when the scroll brings it to rest. Smaller starts later, with more of the card in view |

A card that is already in view before anyone scrolls starts out facing you.

The turn follows the site's own smooth scrolling (Lenis in `site/js/home-motion.js`), at its exact position. The browser rounds the page's position to whole pixels, and a turn tied to that would step. With less motion set there is no smooth scrolling, as on the site today.

## The mouse

| Name | Value | What it is |
|---|---|---|
| beat | 668 ms | The card's own colour change |
| turn | 9.4° | How far past facing you it goes when the mouse is on it |
| grow | 13.5% | How much bigger it gets |
| sink | 14% | Only when the objects stand still: the share of the growth that goes down. Turning, they grow from the middle |
| chase | 6 | How firmly an object goes to where it should be. It takes about a beat |
| rejoin | 1.5 s | How gently it falls back in with the others afterwards. In the works section tool, with one steady speed, it is one move forward to its place instead, 0.6 to 3 s |

- It takes the short way round, forwards or back, and starts in the same frame as the colour.
- Everything reverses from where it is. Nothing jumps or starts over.
- Colour and size use `cubic-bezier(0.25, 1, 0.5, 1)`, the site's `--ease-quart-out`.

## Arriving

With the scroll speeding them up only coming in and leaving, nothing tips up: the speed of the turn is the arrival. What follows goes with the other kinds of scroll.

Opens up, with the laptop's lid already open. Chadwick sent this back on 29 December and turned down only the laptop opening: "i dont think we need to open the laptop in the begining it should just already be wherever it needs to be". From that evening until 30 December the whole arrival was off by mistake. The other arrivals below are kept as ideas.

| Name | Value | What it is |
|---|---|---|
| gap | 0.25 beats | Between one card, line or letter and the next (167 ms) |
| arrive | 2 beats | How long arriving takes (1336 ms) |

An object that arrives comes from 9.4° less and 86.5% of its size. Words fade in place and never rise. In Opens up, the laptop's lid opens from 6° to its own angle, the square tips up from 78° and the phone from 66°, tied to the scroll with `cubic-bezier(0.37, 0, 0.63, 1)`.

## Touch, less motion and off screen

- Touch: the same turn and the same scroll behaviour. There is no hover, and a tap opens the case study.
- Less motion: every object faces you and stays still. The card still changes colour.
- Off screen or in another tab: nothing turns and nothing is drawn.

## For the mouse tool

- The pop up belongs to the same moment as the card's colour, so it starts in the same frame and uses 1 beat.
- Hovering stops the turn with the object facing you, which is when the pop up is on top of it. A label beside the pointer leaves the object visible.
