# Gates: work grid 3D tuner, cleaner interface

OWNS: prototypes/device-tilt/work-grid/**

Scope: the work grid preview with the 3D laptop and phone gets its own tuner, built from the tool-defaults starter kit (his dark rounded Aspekta look, the starter's chrome kept as it is) and the Swipe taste library's product UI defaults: a right panel he can drag wider or narrower and collapse, sliders that move continuously with no preset points, the Light and Dark switch and the preview width in a top bar, everything saved on its own and the device placement rule kept.

Running list (his words, 10 Dec): drag and resize the right side panel; sliders smooth, no preset points, edit as much as he wants; clean the UI up using the strategy in Swipe (the taste library, not the builder); keep the Light and Dark tabs at the top; keep the gap between the device and the text.

- [x] G1: dragging the panel's left edge changes the panel width and the preview area follows; the width survives a reload; double click on the edge restores the starter's default 360 px
  CHECK: node check-ui.cjs resize
  EXPECT: resize check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=def831518d5ca99496b937e0b6b432475f2aae4379a744197e1354d38a0f8b1f; output-bytes=66

- [x] G2: the panel hides from a button in the top bar and comes back, the preview takes the room, and the state survives a reload; at phone width the panel stacks under the preview inside the screen, as the starter does
  CHECK: node check-ui.cjs collapse
  EXPECT: collapse check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=ab8690711ae5b090e12f121c8bacb59214766b6d26f2e33bf65e48b69eabb9a8; output-bytes=114

- [x] G3: sliders are continuous: a 200 pixel drag in 1 pixel moves gives at least 190 distinct values with no jump bigger than three times the average step, a typed value is kept exactly, and dragging the value field scrubs it
  CHECK: node check-ui.cjs sliders
  EXPECT: sliders check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=6d0ac269567899ff0c2af2fa34d4af3fa17c785c5fd0754ad487255a3af6576b; output-bytes=107

- [x] G4: taste library product UI defaults hold in the tuner chrome: every control hit area at least 24 px (touch-target), panel text at least 4.5:1 (improve-text-contrast), values in tabular figures (tabular-numbers), chrome transitions at most 300 ms (fast-ui-animations), hover styles in the tool's own styles only inside a hover media query (hover-only-on-pointer; the starter's tool.css is his kit and is not judged), the selected option carries two cues and aria state (obvious-selected-states)
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=8948d54a31f8a0da00e9a6aa0e34b9909c81d7a1b8a5c79ae0fe6d187a3e176a; output-bytes=87

- [x] G5: Light and Dark and Desktop, Tablet and Phone switch the preview, values reach the devices, a reload keeps every value and Send back lists the moved values in words
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=28411220e89fbc770add1df644fb5be3dbfcde1f39ec192e1db8d1bb78c0eff7; output-bytes=216

- [x] G6: with each device's own height and Device in square at 0 (the rule itself; both move it on purpose), the drawn device bottom sits within 1.5 px of the grey square's bottom edge in Light and Dark at desktop, tablet and phone preview widths, and no page errors at 390, 1000 and 1440 browser widths
  CHECK: node check-ui.cjs gap
  EXPECT: gap check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=ee1cf11f43ec26944d5210396e5c85ecb31a6cbe35b46398bc3d6d93b9a8cc6f; output-bytes=1005

- [x] G7: the tool-defaults checker reports no failure on the tuner page inlined with the starter's inline.mjs
  CHECK: node check-ui.cjs toolcheck
  EXPECT: toolcheck check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=6eb4fb352374281919d5f8a411bf2bf85fecdc98226038cdb3d276af1f729154; output-bytes=74

- [x] G9: a Spacing group changes the square's size and moves it up or down with the device staying on its bottom edge, a device smaller than the square centres in it at 50, and the panel shows the live gaps above and below each device
  CHECK: node check-ui.cjs spacing
  EXPECT: spacing check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=a28b142ff07f33613e14cda441d0445274b7f1e4dde5de5dcf3fc6168caf1d0c; output-bytes=220

- [x] G10: the preview is the "new work section" frame (Desktop 1 MVP file, CS page, node 6640:27637, as updated 14 Dec: "WRK" at 164 in Neutral/050, band 176 tall with a hairline above, bold white headings 4 apart, 12 px arrows, Neutral/050 squares, Neutral/675 bars) at 1440: title, card, heading, arrow, square (at his square size and offset reset) and tag row within 2 px, and those colours, of the frame's positions at the starting values with no reset (his call 14 Dec: "exactly like I have it in Figma"): space above 111.5 and below 136.5, the Design system square 187.28 at the frame's place, opening in Dark
  CHECK: node check-ui.cjs figma
  EXPECT: figma check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=8c6f9bd2f88d1a82c76d81d42bd75127b2fea4c9b9cb29afde824e199bf3db76; output-bytes=600

- [x] G11: fully responsive (his ask, 11 Dec): from 320 to 2560 wide nothing spills sideways, every card keeps heading, square and tags inside it and in order, a tag row never wraps, sizes follow the window and are the Figma sizes at 1440; the tuner's Fit view shows the page at the stage's own width and follows a panel resize
  CHECK: node check-ui.cjs responsive
  EXPECT: responsive check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=6c1f5227a1b8f7787bfe2d451f03542da16f72b60d33429f8c62ac5ed0d9ebdd; output-bytes=337

- [x] G12: a Laptop lid slider opens the lid from closed (0) to lying flat (180) about the hinge, and at every angle, with the laptop's own height and Device in square at 0, the laptop's drawn bottom stays on the square's bottom edge
  CHECK: node check-ui.cjs lid
  EXPECT: lid check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=a9036609cb005776fee2c95c4f692db9f863c66bf2e8e520c6c6361b582d9811; output-bytes=221

- [x] G8: screenshots at phone and desktop width looked at against the running list and the starter: the starter's dark rounded Aspekta chrome, nothing cramped, nothing spilling, field, slider and options on one right edge
  EVIDENCE: manual, 10 Dec, starter rebuild: tuner at 1440 and 390 looked at beside the starter. First pass: number fields stopped short of the slider and the options because the hidden reset kept its own column; fixed by putting the reset inside the field, so field, slider and options share one right edge and controls sit 18 px apart with the hint hugging its slider. Second pass: the starter's top bar, tabs, groups and fields unchanged, Aspekta throughout, nothing cut or spilling; at 390 the top bar wraps as the starter does and the panel follows the preview. Spacing group added later the same day: looked at in the panel at 1440, same field and slider pattern, live gaps line reads at the top of the group (Laptop 63 above, 60 below at rest). Version D from his Figma frame (same day): grid looked at at 1440 Dark and Light, 1000 and 390 beside the Figma render; matches the frame, tags stack centred at tablet width where the row does not fit, phone keeps the row. Fully responsive pass (11 Dec): screenshots at 1440, 1280, 1000 and 768 looked at; at 768 the three cards are tight (square about 100 px) but nothing touches or spills; the tag rows stack once a card is too narrow. No casing (his call, 11 Dec): the preview fills the stage edge to edge with no padding, border or corners, opens on Fit, and the stage ends where the page ends; looked at at 1000 with the panel shut and open and at 390. Lid (11 Dec): side view at 0, 30, 60, 90, 110, 140 and 180 looked at: closed sits on the keyboard, 90 stands straight, 180 lies level with the base, no part passes through the base. Cases, screens, heights and hover (11 Dec): tuner at 1440 on Fit looked at: Cases and screens group reads in the starter's pattern (colour field with swatch and hex, reset inside it; Upload a picture and Back to the start as starter ghost buttons with a plain hint); the phone shows the Haven welcome screen (purple, HAVEN wordmark, Get started pill); hovering the Framework and Haven cards at a 1080 wide preview turns each card Neutral/050 with dark heading and tags, the space black laptop and the phone read clearly on the light card and the cursor pill takes its dark outline. Hover, pill and island (11 Dec, later): phone top looked at close up before and after: before, the sensor ring and lens showed as an outline and a dot on the purple; after, one black pill with the ring and lens inside it, as on the real phone. The pill over the laptop looked at: white ground, dark outline and label, laptop hidden under it. Phone case set to pink and looked at from the back and side: back, camera plateau and rails turn pink, the antenna lines and lenses keep theirs. Tabs (11 Dec, later): tuner at 1440 looked at: no top bar, the preview starts at the top edge; Laptop, Phone, Shared and Notes tabs in the starter's tab row with the hide button; Laptop tab reads Size and position, Resting pose, Case and screen; Saved and Send back sit in a thin foot under the panel. Welcome screen without the button (11 Dec, later): the Haven card looked at at rest at 2x with his new values: HAVEN reads clearly across the phone screen with You belong here. under it and nothing else in the way. Per device hover (12 Dec): Phone tab looked at at 1440: its Hover group reads Zoom on hover, Turn sideways, Turn up and down (dimmed, only for following), Speed in and Speed back, in the starter's field and slider pattern, above Case and screen.

Running list (his words, 11 Dec, with his sent values): his values become the starting values; the laptop and the phone move up and down on their own; the Haven phone shows the purple welcome screen with the Haven logo; a case colour for the phone (and the laptop); upload his own images onto either screen; a new session looks through Swipe for digital, WebGL effects; the white card hover works in this prototype.

- [x] G13: his sent values are the starting values: since 14 Dec his final Send back ("This is final, so you can like lock these in"), typed into the check from his message, with the heading gap and arrow from his 14 Dec Figma frame; the lid opens to 103.2 in the preview; a fresh tuner's Send back says nothing has moved
  CHECK: node check-ui.cjs defaults
  EXPECT: defaults check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=af3a8763474a6e6a6fdc6295f4891b99cc47b115843bfe21d00e4320d57030e6; output-bytes=143

- [x] G14: Laptop height and Phone height move each device up or down on its own: 30 px on one moves its drawn bottom 30 px (within 1.5) and leaves the other device where it was
  CHECK: node check-ui.cjs heights
  EXPECT: heights check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=1bb3c929e9afa0696ac7b10b1e3a8e7d9b75d9e905f1e126bf121da5731f5593; output-bytes=87

- [x] G15: the Haven phone opens on the Haven welcome screen as its screen picture (since 15 Dec his own hvn.png of it) (purple, the Haven wordmark at least 60% of the screen's width, You belong here., no Get started button: his call later on 11 Dec), drawn purple in the preview, and the Mondai laptop keeps its Mondai screen
  CHECK: node check-ui.cjs welcome
  EXPECT: welcome check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=fcac931aa79328252842917816d53a8aac00a181cdcb55dbadfbbc7d8ce7d16d; output-bytes=93

- [x] G16: a Phone case and a Laptop case colour picker recolour each device's case and nothing else (bezel and screen keep their colour); each starts on his sent colour (laptop #39363a, phone #5d4fc4; the model's own colour leaves the case as modelled); the colour survives a reload and reset puts the starting colour back
  CHECK: node check-ui.cjs cases
  EXPECT: cases check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=2bf1ef4e7ecd477800339a9f8f483b78ff4898c678de3a94db5cd59f1644b585; output-bytes=141

- [x] G17: he can upload an image onto the laptop screen and onto the phone screen from the tuner; it fills the screen without stretching, shows in the preview, survives a reload and a reset puts the starting screen back
  CHECK: node check-ui.cjs uploads
  EXPECT: uploads check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=a6da6c401a08049f22eb4731198bf43bcee5e45d293c4af21b7d613bf1f0aeab; output-bytes=135

- [x] G18: the card hover works in the prototype at every preview width with a pointer: in Dark a hovered card turns Neutral/050 with dark heading and tags, in Light it turns ink with light text, and it turns back when the pointer leaves
  CHECK: node check-ui.cjs hover
  EXPECT: hover check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=aac46c7998eb7bce614e7f194ca8b099273fe66e945fbf1ca8a6fc233172c7da; output-bytes=363

- [x] G19: a separate session was started on the Swipe repo to find digital, WebGL effects (distortion, pointer reactions, corners) for the grid and send its report back to this session, changing nothing in any repo
  EVIDENCE: manual, 11 Dec: session session_01NtNprp5nZQtpQDtEetecCd started on ritacompany/swipe (research only); its report reached this session by send_message the same hour (14 capture groups, five picks, ranked: pixel dissolve flip, corner dot grid, pointer speed chromatic split, cursor lit glitch texture, fluted glass backdrop); its record shows no unpushed work. Spot checked against Swipe: the six capture files it names exist, griflan and transform9 are in the captures it says, code/ holds only parallax-images.md, particle-scatter and cursor-spotlight are waiting in taste/INBOX.md.

Running list (his words, 11 Dec, later): the device should not follow the mouse on hover, just do an effect when the card is hovered; the View case study pill filled white so it reads over the laptop; a colour for the iPhone case (G16 has it); something weird at the top of the iPhone (the island showed as an outline and a dot).

- [x] G20: on hover the device no longer follows the pointer by default: it turns by its Turn sideways and grows by its Zoom on hover (set per device since 12 Dec) whatever the pointer does inside the card, drifts back when the pointer leaves, and Follows the pointer stays as an option that still tracks it
  CHECK: node check-ui.cjs hoverpose
  EXPECT: hoverpose check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=612f2e2a5db3711e20e2f61a2722710c453c88113419becdbed655b1ca9a342f; output-bytes=140

- [x] G21: the cursor pill over a hovered card in Dark is black with a white outline and a white label (his call 12 Dec, replacing the white pill of 11 Dec), so the laptop or phone under it does not show through: inside the outline the ground is black
  CHECK: node check-ui.cjs pill
  EXPECT: pill check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=e7a6f2dc4fa4c033aba7e0543d4021c9c6796f37f4cbb2c7bb129d7ad8d630a3; output-bytes=264

- [x] G22: the phone's Dynamic Island draws as one black pill over any screen picture (the welcome screen and an uploaded white picture), not an outline and a dot
  CHECK: node check-ui.cjs island
  EXPECT: island check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=f60dcfc611cdc794d8ae12c77e83f615dd1b4ac5d7f4bcb9ce1ffb3c36e6504e; output-bytes=211

Running list (his words, 11 Dec, later): get rid of the top bar (Light, Dark, Fit, Desktop, Tablet, Phone) or let him hide it; put the laptop and the phone in separate tabs.

- [x] G23: no top bar above the preview; the panel has Laptop, Phone, Layout (added 12 Dec), Shared and Notes tabs; every laptop control is in Laptop and none in Phone, every phone control is in Phone and none in Laptop; the version and preview width sit in a closed Preview group in Shared; Saved and Send back sit at the foot of the panel and Send back works from there; the open tab survives a reload
  CHECK: node check-ui.cjs tabs
  EXPECT: tabs check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=6b36518a85e1b42262587a20f82b0da8077bc305b297c9874ccbe4720d6611de; output-bytes=522

Running list (his words, 12 Dec): custom controls for the phone's zoom effect apart from the laptop's effect settings.

- [x] G24: each device's tab has its own Hover group (Zoom on hover, Turn sideways, Turn up and down) with no speed controls of its own (Speed in and Speed back went on 12 Dec: the timing is the card's); Shared keeps the hover mode and what happens on leaving; a laptop zoom of 1.3 and a phone zoom of 1.05 typed in show as those scales on hover, each card zooming only its own device; his saved values from the shared hover carry into both devices on the next load
  CHECK: node check-ui.cjs perhover
  EXPECT: perhover check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=a390869665b6b05d70fc4adab133a361e79973082cb36b107eed2c1332035e61; output-bytes=220

Running list (his words, 12 Dec): the card hover turns white with a delay and "not everything is delaying at the same rate"; more options for the zoom, "I can't control the height on zoom", "full control over modifying ... every dimension of the design, not the text"; the cursor sometimes says Coming soon over Mondai Framework or Haven and "should always represent the one that's hovering on"; the card headings bold, "WRK" not.

- [x] G25: hovering a card and leaving it, every coloured part (card ground, both heading lines, arrow, tags, square) fades on one clock: sampled at three moments in each direction, every part is within 12 percent of the same point of its own fade; and the Colour fade control sets that clock (at 0 ms the card is fully turned at the first sample)
  CHECK: node check-ui.cjs fadesync
  EXPECT: fadesync check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=53c37b88cfec16738d8a811ac8655b58b07b1d3f37b5521455316dd96e49a895; output-bytes=202

- [x] G26: the cursor pill names the card under the pointer every time: moving across Framework, Design system, Haven and back in both directions, the label reads View case study, Coming soon, View case study at each stop, with no stale label
  CHECK: node check-ui.cjs cursorlabel
  EXPECT: cursorlabel check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=248421cc08c213b943ac20053b44ff269eb477c0a33d2bda9eb95eab6e240fe0; output-bytes=243

- [x] G27: the card headings (company and case study lines) are drawn in Satoshi Bold, the bold face is loaded, and the WRK title stays Medium
  CHECK: node check-ui.cjs bold
  EXPECT: bold check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=f110e707aef4bb3386489ed3e5604be5f75110f50b38e2fc4fa68722d89eaf66; output-bytes=133

- [x] G28: each device's Hover group has Rise on hover, Grow from, Move sideways on hover, Tip on hover and Lean on hover (and Lid on hover for the laptop), Zoom on hover reaches 0.8 to 1.8, and on a hovered card they do what they say on the drawn device: Grow from 0 keeps the drawn bottom, 100 keeps the drawn top, Rise on hover 30 lifts the drawn device 30 px, Move sideways 30 moves it 30 px right, Tip, Lean and Lid change the drawing; the other device does not move; with none of them set the device draws as before (bottom held)
  CHECK: node check-ui.cjs hoverplus
  EXPECT: hoverplus check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=7f1d346aaf1c2847d125685c6f991c807b4eb75af8a0d1e292b77517561a246a; output-bytes=595

- [x] G29: a Layout tab sets every dimension of the elements, in Figma pixels at 1440 scaled with the window: card height, padding sides, padding top and bottom, gap under the first heading line, arrow size, gap between tags, tags up from the bottom, square corners, title padding top and bottom and sides, space above and below, hairline thickness; each one changes its measured box in the preview by the set amount, and at their starting values the page is still the Figma frame (G10) and fully responsive (G11)
  CHECK: node check-ui.cjs layout
  EXPECT: layout check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=be97836261a6e54fba808090fd41418e9d80f9f1e3637088f6156db4fd435fde; output-bytes=432

Running list (his words, 12 Dec): "the movement of the objects when you move your mouse away, like the speed and everything should match the color ... the timing and stuff instead of setting that separate"; the hover cursor button "black with white border and white text instead of the opposite". Mobile and tablet: no hover there, a learn more button later (his note, nothing to build now).

- [x] G30: the devices move on the card's clock: hovering and leaving a card, the device's hover progress at three sampled moments in each direction is within 8 percent of the card colour's progress; one Hover timing control in Shared, Hover sets both (at 0 the device is fully there at the first sample and the card fully turned); the Layout tab no longer has its own Colour fade
  CHECK: node check-ui.cjs motionsync
  EXPECT: motionsync check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=ebd889226baef4c033edd25fd596cc11f6a9ff30d6ba01782c36708df37bfb86; output-bytes=599

Running list (his words, 14 Dec): "I just shared the updated settings. This is final, so you can like lock these in and merge them"; the "new work section" frame updated again; "have a new session update ... the main branch with this updated work section to replace the old one".

- [x] G31: the laptop starts on his own picture, the green Mondai mark (MKDAF.png; his 15 Dec: "I don't think that's the right imagery") and the phone on his own Haven picture (hvn.png, his 15 Dec Send back), both kept in the page's own files, with nothing uploaded in the browser
  CHECK: node check-ui.cjs final
  EXPECT: final check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=a8325697cb81a6c10007a1ea2a591cb1e1b40bcbe98c7828a515d679e2312393; output-bytes=134

- [ ] G32: a new session has put the finished work section (this grid, his final values, the 3D laptop and phone) on the site's main branch in place of the old work section, and its own checks passed

- [x] G33: a screen picture he uploads in the published tuner reaches Claude (his ask 14 Dec, "I sent them over"): it is saved once to the artifact's own asset store as the cropped webp, the row says Saved for Claude, the Send back names the saved asset, and a picture kept in his browser from before is saved on his next visit
  CHECK: node check-ui.cjs vault
  EXPECT: vault check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=28cf9bd171de/16 entries; EXPECT=matched; output-sha256=3326befe5d62bdffc3d9919875d9a7262d786a0d2600e74f21c3d668855677b7; output-bytes=336
