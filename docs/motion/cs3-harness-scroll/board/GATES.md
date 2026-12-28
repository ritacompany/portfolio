# Gates: three ways each room belongs to the whole harness

His words, 28 Dec 2026: "i was expecting to see more of the entire board like in the begining right so i need to see that too. because the idea is the entire board represents the entire harness right? ... we have to like somehow show the entire thing and then connect it to how each element is 'connected to the greater harness' is my main concern. like that is the story ... is it possible to make 3 versions based on thsi concept?"
Constant across the three: the opening, the rooms (Reliability, Loop engineering, Context engineering), the other seven passing quickly, the ending, the words, the pace. Only the connection differs.

- [x] V1: all three open on the whole board and end on the whole board, with every one of the ten rooms on screen both times
  CHECK: node check.mjs whole
  EXPECT: WHOLE_OK
  EVIDENCE: 28 Dec, WHOLE_OK
- [x] V2: the connection is really there: A's screen gains one piece for each room, B's whole board stays on screen through every room, C's line reaches every room in order and closes
  CHECK: node check.mjs link
  EXPECT: LINK_OK
  EVIDENCE: 28 Dec, LINK_OK
- [x] V3: in each version every word is there and clear of the drawing, nothing moves under words, the same place shows the same picture and a steady scroll has no lurch
  CHECK: node check.mjs steady
  EXPECT: STEADY_OK
  EVIDENCE: 28 Dec, STEADY_OK at 1280, 1440 and 1920
- [x] V4: switching keeps the place, sliders, notes and the pick save and copy back, and his tool rules pass
  CHECK: node check.mjs use
  EXPECT: USE_OK
  EVIDENCE: 28 Dec, USE_OK, the shared tool check included
- [x] V5: a real scroll keeps up in all three, and a fresh reviewer who saw only stills can say in their own words how each version connects a room to the whole
  EVIDENCE: 28 Dec, `node check.mjs scroll` gives SCROLL_OK: 17 ms for a typical frame in all three, 33 at the slow end. One fresh reviewer described all three connections from stills alone and ranked B first, then C, then A
- [x] V6: he scrolled all three and picked one, or said what to combine
  EVIDENCE: 28 Dec, his words: "a with the path guider thign of c"
- [x] V7: D joins the two: it comes back to all ten rooms after each one, the middle screen gains a piece each time, and the path only moves forward and closes; V1 to V4 hold for it too
  CHECK: node check.mjs link D
  EXPECT: LINK_OK
  EVIDENCE: 28 Dec, LINK_OK, with WHOLE_OK, STEADY_OK, USE_OK and SCROLL_OK for D
- [x] V9: his "it's like not filling the whole screen": the page fills the window at every size, 1280 to 2560 wide, with the words clear of the drawing
  CHECK: node check.mjs fill
  EXPECT: FILL_OK
  EVIDENCE: 28 Dec, FILL_OK, with STEADY_OK at six window sizes
- [ ] V8: he scrolled D and said it is the one to build the other rooms on
  EVIDENCE: pending

Page: https://claude.ai/artifact/E9GNnqNxebbPXjdDw5mPke
The drawing kit comes from the built harness page, as in `../room/`.
