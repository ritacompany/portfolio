# Gates: three interactions for each moving rebus board

OWNS: docs/rebus/interactions/**

Scope: one private page where Chadwick can feel three alternative behaviours on boards 51, 52b, 58, 58.5 and 59, each traced to a 21st.dev component.

- [x] G1: 15 alternatives, three per board, each with a name, trigger, click meaning, phone line, less motion line and a 21st link; one pick per board; at least one per board needs no click; no 21st component used twice
  CHECK: node docs/rebus/interactions/check.mjs data
  EXPECT: data ok
  EVIDENCE: data ok: 15 alternatives, 15 different 21st components

- [x] G2: at rest every board matches the canvas board (same words, same positions within 2 px at 1440)
  CHECK: node docs/rebus/interactions/check.mjs rest
  EXPECT: rest ok
  EVIDENCE: rest ok on all five boards, 486 comparisons

- [x] G3: every alternative responds to its own trigger with a mouse at 1440 and 768 and with touch at 768 and 390, throws no error and never scrolls sideways; with less motion on, nothing moves by itself
  CHECK: node docs/rebus/interactions/check.mjs use
  EXPECT: use ok
  EVIDENCE: use ok on all five boards, 75 runs (mouse 1440 and 768, touch 768 and 390, phone preview) and 15 with less motion

- [x] G4: the frame rate holds while each alternative moves (median frame under 20 ms, worst 5% under 40 ms in headless Chromium)
  CHECK: node docs/rebus/interactions/check.mjs smooth
  EXPECT: smooth ok
  EVIDENCE: smooth ok, 17 ms median and 95th on all 15, headless Chromium in the cloud, not a real phone

- [x] G5: favourites, notes and the last view survive a reload and the send button gives them back as plain text; arrow keys step through all 15
  CHECK: node docs/rebus/interactions/check.mjs keep
  EXPECT: keep ok
  EVIDENCE: keep ok, 9 of 9 over http on a busy machine. Opened as a local file on a busy machine it lost saved data in some runs, which the published page does not do

- [x] G6: the harness tool-check passes on the built page (manual, output noted)
  EVIDENCE: tool-check passed at 390, 768, 1280, 1440 and 1920

- [x] G7: screenshots of all 15 in motion at 1440 and 390 looked at one by one: words readable, nothing spilled, the idea is visible in a still (manual)
  EVIDENCE: all 15 viewed at 1440 and 390 on 22 Dec. Fixed from the looks: starter styles leaking into boards, words under shapes and cut pictures on the 58.5 phone layout, no room to scroll on phones, the bar scrolling away

- [x] G8: the page copy had the humanizer skill's full pass (manual)
  EVIDENCE: copy written and audited against the humanizer list before the build

- [ ] G9: Chadwick has felt it and sent favourites back (manual, his)
  EVIDENCE: pending

- [x] G10: 51 D and E (his idea, 23 Dec): nothing changes while on a band, colour follows the exit up or down, D stays and E goes home
  EVIDENCE: scripted sweep down then up on 23 Dec read the band colours at each step; no change while on the first band, D kept both passes, E was back to the originals. check.mjs data now expects 17 alternatives, 15 of them from 21st

- [x] G11: 51 F (his note, 23 Dec): the pink bars are replaced by pictures from his own world with a white magazine edge, made with Krea 3 in FLORA, words still and readable
  EVIDENCE: all 15 cutouts and the running board looked at, 1440 and 390, on 23 Dec. use, rest, smooth and keep rerun for 51 F

- [x] G12: 51 G (his second note, 23 Dec, relayed from the chat that started this one): green bands with white text turn black with white text once left, stay black, D untouched
  EVIDENCE: sweep read on 23 Dec: green at the start and while on a band, black after leaving by cursor and by scrolling under a still cursor, still black on the way back. use, rest, smooth and keep rerun

- [x] G13: 51 H joins F and G (his yes, 23 Dec): cutouts slide over green bands, a band turns black once left, F and G still work alone
  EVIDENCE: band colours read through a sweep and a scroll under a still cursor, cutout positions read moving in the same run, screenshots at 1440 and 390 looked at. use, rest, smooth and keep rerun

- [x] G14: 58 has one tag and one picture per line, one type size, inside 40 px margins at 1440, with A, B and C working (his ask, 23 Dec, relayed)
  EVIDENCE: measured 23 Dec: 11 lines, one picture each, all 160 px type, widest line x 53 to 1358. use (15 runs), rest, smooth and keep pass; looked at 1440 and 390
