# The words on the cards: review log

## Round 1
Own review of the film strips of all seven, and of the card at 1440, 768, 390 and 1920.
- P1: the words sat 5 px lower than the second line of the name. They share a baseline now, measured within 1.5 px at five widths. Fixed.
- P1: the number in Counts up stood 4 px higher than the words that follow it. Fixed.
- P1: at 14 px the words were small beside a 20 px name. They start at 16. Fixed.
- P1: Locks in was a blur with six thin strips. It has five. Fixed.
- P1: at tablet width View case study ran into LGBTQIA + teen app. The words go on more lines by themselves when they do not fit beside the name. Fixed, checked.
- P2: the loading bar's dots had a darker line at every letter. The blocks follow whole pixels now. Fixed.
- P2: on the way out, about 90 ms in, everything on the card is grey on grey. That is the card's own colour change. The name and tags do the same. Left.
- P0: on a slow computer the words lagged behind the card, because a slow frame counted for less time than it took. Fixed.

## Round 2, the tool
Found while looking at the phone pictures: the card went dark when the real mouse left it for the controls. The pretend mouse takes over now. Fixed, checked.

A fresh tester used it in odd orders and found three faults, each seen twice:
- P1: F straight after the Compare list changed the comparison and did not go full screen. Fixed, checked.
- P2: a Send back text opened with the wrong starting look marked. The text carries it now. Fixed, checked.
- P2: Send back named a preset that had been changed since. It says so now. Fixed, checked.
- Noted by the tester: in full screen the controls lie over the Haven card, right where its words come in. They can move to the left now. Added, checked.
- Left: two presets can have the same name.

A second fresh tester did fifteen jobs with it at three sizes and found four faults, each seen twice:
- P1: the wheel did not scroll the controls in full screen. The test browser does that on an empty page too, and Chadwick has browsed shapes in full screen before, so it is most likely that browser. The tool now moves the controls itself when the browser does not. Fixed, checked.
- P1: what was tuned in one way in was lost after trying another. Each way in keeps its own tuning now, and Reset brings the start back. Fixed, checked.
- P2: the starting look after opening a file, and the controls over the Haven card: the same two the first tester found, fixed by then.
- Left: changing the speed plays the part being worked on. That is meant, so the speed can be seen.
- Found by the checks at the end: with less motion set, the site's own rule gave every letter a 1 ms change, so on a busy computer the words could come a frame late. They have none now. Fixed.
- Seen in the last pictures: the signs in Decodes stood 1 px above the letters. They stand on the same line now. Fixed, checked.
