# Works section motion: review log

## Round 1

Fresh eyes: saw every idea do what the state list says, and called the broken mark, the unreadable product screens and the flashing cards the worst of it.

Found and fixed:
- C broke the squiggle into pieces while it rolled. The line now stays whole and only the colour behind it rolls.
- B's product screens could not be read at the size of the card. Each one is now cut close to one thing: capacity, a day, a pathway.
- The phone's glass flickered through its screen while it tipped up. The depth range is tighter now.
- Passing light lit up a dark laptop. The picture is on from the start.
- B arrived from a black screen and then rushed. It now starts with green already showing.
- D moved too little and bent the ends of the line. It moves half as much again and the mouse no longer pulls at the ends.
- Opens up had objects floating before their cards. The lines and words come earlier.

Found by the builder in the same round:
- The laptop's card lit up after its neighbour in Passing light.
- On a tablet the section is in view before anyone scrolls, so Opens up had nothing to follow. That part now opens by itself.

Two fresh testers used the page in a real browser:
- B stayed on the green picture and Play stopped before the cards. The checks had swapped the browser's own timer for a test one, which hid it. The page check and the rest check now use the plain browser.
- The A to D keys stopped after a click inside the page, and a brought in laptop could not be removed. Both fixed.
- Send back left out the settings of a laptop that was brought in, and a second one replaced the first. Both fixed.

## Round 2

Fresh eyes: the same list, checked again by the builder on new strips of the changed parts.
- P1: Passing light turns three cards from dark to light in under two seconds. That is the idea itself; Chadwick decides if it is too much.
- P1: the pop up label can cover the laptop's screen when the mouse is on it. It belongs to the mouse tool session.
- P2: One line starts and ends as a small chip.
- P2: the turn in Drawn in is small.

## Round 3, the objects

The screen ideas of rounds 1 and 2 are out: Chadwick has their own plans for the screen. This round is about how the objects turn.

Fresh eyes: saw full circles end over end and on the spot, a sway and three scroll behaviours as listed, no floor, and picked the turntable with scrolling pushing it.

Found and fixed:
- After a hover the object stayed out of step with the others for seconds. It is back with them in about two.
- Bring it to rest spun once round in two thirds of a second. It now makes half a turn, from its back to its front.
- A small scroll threw the objects through a whole turn. The push is a third smaller and eases off over twice the time.
- A black lid almost vanished on the black card. A dark laptop gets more light while its back is to you.
- Tall laptops ran into the card's name while going end over end. They are made just small enough to fit.

Two fresh testers used the page in a real browser:
- A scroll choice did nothing while the turn was set to As today. It now starts the turntable.
- On a phone the preview scrolled away while choosing. It stays at the top.
- The first Try it on your page jumped. It waits for the page and then scrolls.
- A new width during an arrival ended below the cards. It ends on them.

Open:
- P1: with Drives it, someone who stops scrolling early is left looking at a back. That is how it works by nature.
- P2: the white square is flat, so it thins to a line when it is edge on.
- P2: the backs and undersides of the laptops are plain.
- P2: at the highest hover numbers in the panel the laptop covers the card's name.

## Round 4, feeling the scroll

Chadwick's answer to round 3: the turntable is great, they want to feel the three scroll behaviours by hand, without the big title and with the site's smooth scrolling on.

Changed:
- The page opens on the live section with the turntable. One control above it switches between Pushes it, Drives it and Brings it to rest. The page stays where it is and the objects carry on from where they are.
- The big title is hidden and its space is closed, in the copy only. A switch brings it back.
- The turn follows the smooth scrolling at its exact position. It used the browser's rounded position before, which steps.
- The three scroll films were made again without the big title.

Measured in the page inside the page, with real wheel events: one wheel tick of 100 pixels eases over 53 frames, the biggest step is 9.5 pixels, and the turn never changes speed by more than 0.4 degrees from one frame to the next. With less motion set, smooth scrolling is off.

Looked at by the builder at 1440, 768 and 390, and in the three films.

Fresh eyes: the three films match the state list, nothing is broken and the space without the title reads naturally at all three widths.
- P1: Brings it to rest does most of its turning while the cards are cut off at the edge of the window, so it can look almost still.
- P1: with Pushes it, the turn the other way after scrolling up is easy to miss.
- P1: Drives it and Brings it to rest look the same until the page moves past the middle.
- P1: a dark laptop's back is close to the black of the card. Fixed the same day: the laptops have the designer's new backs, and a thin light from above draws a dark lid's outline. More light alone turned it grey.
- P2: the white square thins to a line edge on.

Left as they are until Chadwick has felt them, because their hand on the scroll decides how strong each should be.

Open:
- P1: with Drives it, someone who stops scrolling early is still left looking at a back.
- P2: not felt on a real graphics card or inside claude.ai by the builder. Chadwick's own scroll is that test.

Later the same day:
- The live page has a Fill size and opens on it: all the room at real size, checked from 390 to 2560 wide and while the window or the side panels change.
- Chadwick parked the works section: the live site keeps what it has for now.
- One check, that the front looks the same with and without the light behind it, missed once in its last 24 runs on a busy computer. Found later: the check stopped the clock while one frame was still on its way and photographed the frame before. The page was right; the check now waits.
- Full screen, their ask: "And then like I click controls and bottom full screen mod, I could like open the control panels like where I do the editing". Built the way the mouse tool does it, with a slider for every number and two new ones: turns in one window of scroll for Drives it, and length of the turn for Brings it to rest. Looked at on 1440 and 390. On a phone the open controls covered the laptop and could not be closed; both fixed.
- On a very slow computer the laptop is drawn with fewer pixels and faint dots show across its screen while it turns. At normal speed the screen is clean.
- Flick, Chadwick's own idea after feeling the four: a soft turn that never stops, half as fast in the middle of the window, and a spin from the scroll's own speed that runs on and eases back. Measured: 25 degrees a second at the edge, 13 in the middle, 177 on one wheel tick, 673 on a hard scroll, soft again within five seconds and going the same way. The film was looked at by the builder; there was no fresh eyes round, because the feel is Chadwick's to judge by hand.
- The editor is down to five sliders. Hover, slow motion and the other ideas are folded away.
- A slow moment while loading used to leave the laptop at low quality for good. It now gets its quality back once the computer keeps up.
- Chadwick after feeling Flick: "honestly this is really good", except that the laptop should not open at the start. It is already open now, and a page left on the opening is moved off it. The lid was read on every frame of the way in and never moved. The picture on the screen went to its own session, "Portfolio: laptop screen animation" (branch `claude/laptop-screen`).
