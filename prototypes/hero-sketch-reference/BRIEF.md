# Hero brief: what the picture must be (3 Dec)

The one place for the hero. Read this first, then the newest folder in `rounds/`. HANDOFF.md keeps the part history; where it disagrees with this file, this file wins.

## The picture in one paragraph
A cartoon sketch on black of his frosted glass Y pipe, with a small, light bouquet growing out of both openings. The hardware and the plants belong to each other: the stems go down into the spring, which holds them; thin wires climb and wrap the coral. Stems grow like plants, each with its own lean and weight. Blooms tilt every way, overlap, and some sit behind others or behind the pipe. One big veined bloom leads; everything else is smaller and different. It is calm, not crowded, and the sketch is handed to an image model with a prompt to make it real, so it shows shape, placement and color, not finish.

## The two sources (pieces on the parts board)
- Sync Next 23 (`pieces/B2C3.jpg`): the frosted pipe, the sweep of glossy strands, the coral in a cup, the box with sliders.
- Cable flower (`pieces/660C.jpg`): big veined blooms that hold hardware in their middles, stems that are bundled cables, wires wrapping everything, ribbed boots, zip ties.
What they share and our drawings lacked: everything is tangled into one mass, nothing stands alone on a stick.

## His standing rules, newest wins
- One cartoon sketch style; no photo cutouts, no realistic 3D. "It all needs to be the same, like more cartoony vibe" (27 Nov).
- Natural, never robotic: no ruler straight stems and no weird swoops. "They don't seem natural at all" (27 Nov), "robotic and like straight lines" (3 Dec).
- Depth through overlap, not through realism. "things like being behind each other" (25 Nov).
- Do not keep the old layout. "Why are you still sticking so strictly though to the way things were laid out before?" (25 Nov)
- Less going on. "I think there's two much going on, it's over the top" (27 Nov).
- Right side: big blooming veined flowers. "those right ones are supposed to be big blooming flowers for sure" (25 Nov). The veins look like Cable flower's.
- The purple flower from A, bigger (27 Nov).
- Left: the B flowers he liked most (wavy veined blooms and pink starbursts), or coral decorated with tiny flowers and metal pieces. No flowers on coral ends (27 Nov).
- Puffs at different heights on plain colored stems, never dotted (27 Nov).
- No leaves, or tiny ones only (27 Nov).
- No white flowers, no caterpillar, no rose like flower, no blue flower (27 Nov).
- Pipe bottom runs straight left, no twist (27 Nov).
- Thin precious coral is out: he never wanted the skinny stick (25 Nov), though HANDOFF.md lists it.
- Palette: his five families (HANDOFF.md, 25 Nov), spread, never grouped by part.
- No twisted cable braid. "the weird twisty chordy thingy ... I like hate that" (3 Dec). No plugs either: the stems go down into the spring, which is there to hold them (6 Dec). The spring can be smaller, or more stems can fill it.
- One small, light bouquet: everything sits together, nothing leans out on its own. "I want them to be like integrated ... more like a small like light bouquet" (3 Dec).
- Few flower types and few colors, picked by him from a list. "I didn't expect so many different types of flowers" (3 Dec).
- C's flowers are the base (3 Dec).
- Flowers by shape, never by color (6 Dec). Now (7 Dec): veined cup blooms on the left pipe; ruffle blooms on the right, the veined ruffle lead the largest; bursts in varied sizes on the right. No noodle and no pom.
- Stems grow first and each flower sits on its stem tip facing along it. No stem reaches sideways to meet a head and none twists. "I told you 16 times the original stem sucked" (7 Dec). Checked by node check.mjs grown.
- Only in-between angles: no head faces straight at the viewer and none is a flat side profile. Each tilts its own way. "it feels very inorganic the way they're positioned" (6 Dec).
- Shape before color: he picks flower types from drawings in one neutral color, each at a few angles. Color comes after (6 Dec). Color waits until he asks for it in words; an unclear message gets a read back, never a guess (7 Dec). See rounds/2026-12-03-round8/list-picks-2026-12-06.md.
- From 18 Nov, still standing: nothing droopy, nothing centered like an eye, no sunflowers or roses, blooms big enough to hold their own next to the tube.

## How a round works
1. Reread this file and his newest words. Write the round's gates before drawing.
2. Draw three versions with different structures, not one idea reworded.
3. Run `check.mjs` in the round folder. It must also fail the previous round where he called it wrong.
4. An independent reviewer that did not draw the round answers the look questions below for each version, with the two sources beside it.
5. Show him one page: the three versions large, one line each on the idea, my pick.
6. Copy his words into the round folder word for word, then update this file. Nothing lives outside the repo.

## Look questions for the reviewer (yes or no, with one line why)
1. Do the stems read as grown, with no ruler lines and no arbitrary swoops?
2. Does hardware turn into plant somewhere you can point to (a cable becoming a stem, wires wrapping)?
3. Do things sit in front of and behind each other?
4. Is there one clear lead bloom, with the rest smaller and varied?
5. Is it one cartoon style throughout?
6. Is it calm rather than crowded?
7. Next to the previous round, is it less robotic?

## Where it stands (8 Dec)
- Round 9 D (grown stems, grey) is the current version, default tab on https://claude.ai/artifact/8dyqjCFLYaGXuUP5sHcnCg. It passes every check, now including stemshow, apart and leadsize, and the control fails round 8.
- Fresh reviews still flag the lower right ruffle (reads as turned off its stem) and overlap at the top of the bouquet. Waiting on his look.
- Round 8 history stays below in git; the parts list and his 6 Dec picks are in `rounds/2026-12-03-round8/list-picks-2026-12-06.md`.

## Picked (8 Dec, later)
- Gap fill E is the current hero: D plus a fourth ruffle in the hole in the right set. His words: "its better if its just like another purple flower instead. just do that so gap fill E".
- The other types tried in that spot (cup bloom, orchid, carnation, hellebore) are dropped.
- On hold (17 Dec): he likes E a lot and wants it kept as it is for now; he is not sure the hero will be used. Nothing changes until he says so, including the flip below.
- Idea on hold, his words: "it'd be fun to add some more surrillis elements to this, like to the flowers, but let's hold off". Do not start it until he asks.
- Earlier ask, not started and now on hold: "try flipping the right section of flowers and seeing what it looks like". Build it as a new version from E: mirror the right set about the spring (root x about the spring, lx and bow negated, rolls negated), then run check.mjs and gapcheck.py and add a tab next to E on the review page.
- Still grey. Color waits until he asks.
