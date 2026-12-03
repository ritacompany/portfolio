1. After the hero alone: they built a design system for an unlaunched startup so AI agents can build its screens in Figma, and I care a little because it is a real attempt at the problem I am hiring for, though "AI scalable" and "a way for agents to build screens" is vaguer than the body that follows.

2. Headlines only: it reads as a story, not a list of rules. Agents shrank 80 of 145 buttons, a colour called Placeholder sat on 213 layers and only 2 were placeholders, a script found 596 faults, a hand edit became a rule, two sprints shipped, then a test that came back no better. That arc has a plain admission at the end, which I trust.

3. After the whole page: this person works out why agents get things wrong, fixes the file instead of the screen, and is honest that the repeat test showed no improvement and that every screen still passes through them. I believe they can set up a system agents build from, but I am less sure it works at team scale, since it all runs through one reviewer.

4. What I would remember tomorrow: a colour named Text/Placeholder on 213 layers where only 2 were placeholders, renamed Text/Meta. It is a concrete example of an agent trusting a name.

5. Where I started skimming: "Two cards can sit as close as 32 pixels, because each card's border already separates it from its neighbour. Bare content has no border, so when either side is bare the gap goes up to 48." The spacing section turns into a rules document, and the next sentence ("That's what an agent needs on a screen nobody has drawn yet, where there's no example to copy...") is long and abstract. I came back for "A hand edit" and "What's still open".

6. Lines that read as AI written, stiff or like a rules document:
- "Designed as a way for AI agents to build Mondai's screens from the same parts and rules its designers use." (tagline: "a way for" is vague and it is a spec sentence, not a person talking)
- "When the two features they built with the check running reached handoff, it found none of their faults left in the screens." (tangled; "it found none of their faults left" is awkward)
- "Frames fill their space unless their content sets the size, the way a line of text or an icon does, and a button on its own takes one or two grid columns, 104 or 232 pixels." (rules document sentence)
- "That's what an agent needs on a screen nobody has drawn yet, where there's no example to copy and it has to work out the gap from which sides have a border." (over-built, explains its own point)
- "Agents place things by their numbers, so they'd never snapped to it once." (odd phrasing and tense)
- "My other review corrections go into the file the same way, as a script check when it can be measured and as a written rule when it can't, so the next agent starts with them." (policy statement)
- "The library's own components haven't all caught up. At the last count, a few days before that change, about a third of their colours still pointed at raw shades." (confusing timing, reads like a footnote)
- "Next the system has to hold up on a phone: a mobile version of about 120 screens is already under way in the library's own Figma file." (stiff, "has to hold up" is filler)

7. Verdict: FAIL. I could answer 1 and I would remember the Text/Placeholder detail, but more than three lines read as stiff or like a rules document, mostly in the spacing, hand edit and hero sections.
