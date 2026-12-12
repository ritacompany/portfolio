# Gates: work grid 3D tuner, cleaner interface

OWNS: prototypes/device-tilt/work-grid/**

Scope: the work grid preview with the 3D laptop and phone gets its own tuner, built from the tool-defaults starter kit (his dark rounded Aspekta look, the starter's chrome kept as it is) and the Swipe taste library's product UI defaults: a right panel he can drag wider or narrower and collapse, sliders that move continuously with no preset points, the Light and Dark switch and the preview width in a top bar, everything saved on its own and the device placement rule kept.

Running list (his words, 10 Dec): drag and resize the right side panel; sliders smooth, no preset points, edit as much as he wants; clean the UI up using the strategy in Swipe (the taste library, not the builder); keep the Light and Dark tabs at the top; keep the gap between the device and the text.

- [x] G1: dragging the panel's left edge changes the panel width and the preview area follows; the width survives a reload; double click on the edge restores the starter's default 360 px
  CHECK: node check-ui.cjs resize
  EXPECT: resize check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=def831518d5ca99496b937e0b6b432475f2aae4379a744197e1354d38a0f8b1f; output-bytes=66

- [x] G2: the panel hides from a button in the top bar and comes back, the preview takes the room, and the state survives a reload; at phone width the panel stacks under the preview inside the screen, as the starter does
  CHECK: node check-ui.cjs collapse
  EXPECT: collapse check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=15137f2f5654b9f488d35678bf988a205cd8b6222d769d98f14e23c80083cd9e; output-bytes=114

- [x] G3: sliders are continuous: a 200 pixel drag in 1 pixel moves gives at least 190 distinct values with no jump bigger than three times the average step, a typed value is kept exactly, and dragging the value field scrubs it
  CHECK: node check-ui.cjs sliders
  EXPECT: sliders check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=026ffa2e456c083602fa60f24641433ce8a10ac9964455a248fe96f3e4b0ddf0; output-bytes=103

- [x] G4: taste library product UI defaults hold in the tuner chrome: every control hit area at least 24 px (touch-target), panel text at least 4.5:1 (improve-text-contrast), values in tabular figures (tabular-numbers), chrome transitions at most 300 ms (fast-ui-animations), hover styles in the tool's own styles only inside a hover media query (hover-only-on-pointer; the starter's tool.css is his kit and is not judged), the selected option carries two cues and aria state (obvious-selected-states)
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=8948d54a31f8a0da00e9a6aa0e34b9909c81d7a1b8a5c79ae0fe6d187a3e176a; output-bytes=87

- [x] G5: Light and Dark and Desktop, Tablet and Phone switch the preview, values reach the devices, a reload keeps every value and Send back lists the moved values in words
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=ae3d8f87a79d2d8dcc386ace229ee9e3758dce192063baa3523d89089ce4e03c; output-bytes=204

- [x] G6: with each device's own height and Device in square at 0 (the rule itself; both move it on purpose), the drawn device bottom sits within 1.5 px of the grey square's bottom edge in Light and Dark at desktop, tablet and phone preview widths, and no page errors at 390, 1000 and 1440 browser widths
  CHECK: node check-ui.cjs gap
  EXPECT: gap check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=909f0e18d4db/16 entries; EXPECT=matched; output-sha256=2e1492b04e63b6bb5d04b0da73281cb29ffb022adf12e533cc7ba2cea4222d1d; output-bytes=1005

- [x] G7: the tool-defaults checker reports no failure on the tuner page inlined with the starter's inline.mjs
  CHECK: node check-ui.cjs toolcheck
  EXPECT: toolcheck check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=6eb4fb352374281919d5f8a411bf2bf85fecdc98226038cdb3d276af1f729154; output-bytes=74

- [x] G9: a Spacing group changes the square's size and moves it up or down with the device staying on its bottom edge, a device smaller than the square centres in it at 50, and the panel shows the live gaps above and below each device
  CHECK: node check-ui.cjs spacing
  EXPECT: spacing check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=48f09557bf15/16 entries; EXPECT=matched; output-sha256=cee8f0f83f08550dd4140feebce9c3bc175d53df130cd7f4e897f94a2d4340d7; output-bytes=224

- [x] G10: the preview is the "new work section" frame (Desktop 1 MVP file, CS page, node 6640:27637) at 1440: title, card, heading, square and tag row within 2 px of the frame's positions, opening in Dark
  CHECK: node check-ui.cjs figma
  EXPECT: figma check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=6b31db598985/16 entries; EXPECT=matched; output-sha256=94aac5dfbec2e6561bb9000394ee2b6370c15b0e13ca9394aeca80bd8c186c8e; output-bytes=448

- [x] G11: fully responsive (his ask, 11 Dec): from 320 to 2560 wide nothing spills sideways, every card keeps heading, square and tags inside it and in order, a tag row never wraps, sizes follow the window and are the Figma sizes at 1440; the tuner's Fit view shows the page at the stage's own width and follows a panel resize
  CHECK: node check-ui.cjs responsive
  EXPECT: responsive check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=4dde8270c012/16 entries; EXPECT=matched; output-sha256=b3ee03e0997c1b560ca07da1eaff9c1e713c987864aa802cd3821d613522e49c; output-bytes=324

- [x] G12: a Laptop lid slider opens the lid from closed (0) to lying flat (180) about the hinge, and at every angle, with the laptop's own height and Device in square at 0, the laptop's drawn bottom stays on the square's bottom edge
  CHECK: node check-ui.cjs lid
  EXPECT: lid check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=909f0e18d4db/16 entries; EXPECT=matched; output-sha256=0d0b98db6f504cc8b7ef906481ee12c6130c5f3d47a1e79fccb4dcb8294d5d8b; output-bytes=221

- [x] G8: screenshots at phone and desktop width looked at against the running list and the starter: the starter's dark rounded Aspekta chrome, nothing cramped, nothing spilling, field, slider and options on one right edge
  EVIDENCE: manual, 10 Dec, starter rebuild: tuner at 1440 and 390 looked at beside the starter. First pass: number fields stopped short of the slider and the options because the hidden reset kept its own column; fixed by putting the reset inside the field, so field, slider and options share one right edge and controls sit 18 px apart with the hint hugging its slider. Second pass: the starter's top bar, tabs, groups and fields unchanged, Aspekta throughout, nothing cut or spilling; at 390 the top bar wraps as the starter does and the panel follows the preview. Spacing group added later the same day: looked at in the panel at 1440, same field and slider pattern, live gaps line reads at the top of the group (Laptop 63 above, 60 below at rest). Version D from his Figma frame (same day): grid looked at at 1440 Dark and Light, 1000 and 390 beside the Figma render; matches the frame, tags stack centred at tablet width where the row does not fit, phone keeps the row. Fully responsive pass (11 Dec): screenshots at 1440, 1280, 1000 and 768 looked at; at 768 the three cards are tight (square about 100 px) but nothing touches or spills; the tag rows stack once a card is too narrow. No casing (his call, 11 Dec): the preview fills the stage edge to edge with no padding, border or corners, opens on Fit, and the stage ends where the page ends; looked at at 1000 with the panel shut and open and at 390. Lid (11 Dec): side view at 0, 30, 60, 90, 110, 140 and 180 looked at: closed sits on the keyboard, 90 stands straight, 180 lies level with the base, no part passes through the base. Cases, screens, heights and hover (11 Dec): tuner at 1440 on Fit looked at: Cases and screens group reads in the starter's pattern (colour field with swatch and hex, reset inside it; Upload a picture and Back to the start as starter ghost buttons with a plain hint); the phone shows the Haven welcome screen (purple, HAVEN wordmark, Get started pill); hovering the Framework and Haven cards at a 1080 wide preview turns each card Neutral/050 with dark heading and tags, the space black laptop and the phone read clearly on the light card and the cursor pill takes its dark outline. Hover, pill and island (11 Dec, later): phone top looked at close up before and after: before, the sensor ring and lens showed as an outline and a dot on the purple; after, one black pill with the ring and lens inside it, as on the real phone. The pill over the laptop looked at: white ground, dark outline and label, laptop hidden under it. Phone case set to pink and looked at from the back and side: back, camera plateau and rails turn pink, the antenna lines and lenses keep theirs. Tabs (11 Dec, later): tuner at 1440 looked at: no top bar, the preview starts at the top edge; Laptop, Phone, Shared and Notes tabs in the starter's tab row with the hide button; Laptop tab reads Size and position, Resting pose, Case and screen; Saved and Send back sit in a thin foot under the panel. Welcome screen without the button (11 Dec, later): the Haven card looked at at rest at 2x with his new values: HAVEN reads clearly across the phone screen with You belong here. under it and nothing else in the way. Per device hover (12 Dec): Phone tab looked at at 1440: its Hover group reads Zoom on hover, Turn sideways, Turn up and down (dimmed, only for following), Speed in and Speed back, in the starter's field and slider pattern, above Case and screen.

Running list (his words, 11 Dec, with his sent values): his values become the starting values; the laptop and the phone move up and down on their own; the Haven phone shows the purple welcome screen with the Haven logo; a case colour for the phone (and the laptop); upload his own images onto either screen; a new session looks through Swipe for digital, WebGL effects; the white card hover works in this prototype.

- [x] G13: his sent values are the starting values (his second Send back of 11 Dec, which replaced the first): a fresh tuner holds Dark; laptop size 1.07, height 27, lid 103.2, turn -25, tip -2.5, lean 4.6, case #39363a; phone size 0.86, height 21, turn -28.2, tip -17, lean -10.6, case #5d4fc4; both 1.10, square 1.16 and 23 px, device in square 16; hover 9.4, 15, 0.219, 1.135 and 0.056; camera 17.7, shine 0.32, light 0.90; the preview frame starts on the same values, and Send back on a fresh tuner says nothing moved
  CHECK: node check-ui.cjs defaults
  EXPECT: defaults check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=462876726570/16 entries; EXPECT=matched; output-sha256=c269c5e21bb9846f0b9ecb5bdc23146cc0739ad3a872e790513877cbccd53328; output-bytes=143

- [x] G14: Laptop height and Phone height move each device up or down on its own: 30 px on one moves its drawn bottom 30 px (within 1.5) and leaves the other device where it was
  CHECK: node check-ui.cjs heights
  EXPECT: heights check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=74e1b0a3b82f/16 entries; EXPECT=matched; output-sha256=503f0ddd96b900f9327d70a6614ffae01f346d58e7ec477ab9cd66972bdc97ea; output-bytes=87

- [x] G15: the Haven phone opens on the Haven welcome screen as its screen picture (purple, the Haven wordmark at least 60% of the screen's width, You belong here., no Get started button: his call later on 11 Dec), drawn purple in the preview, and the Mondai laptop keeps its Mondai screen
  CHECK: node check-ui.cjs welcome
  EXPECT: welcome check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=909f0e18d4db/16 entries; EXPECT=matched; output-sha256=a19a615069a022b10394c9bb01addcce6f2b1178142b80332c4e031ecb4fc8cf; output-bytes=95

- [x] G16: a Phone case and a Laptop case colour picker recolour each device's case and nothing else (bezel and screen keep their colour); each starts on his sent colour (laptop #39363a, phone #5d4fc4; the model's own colour leaves the case as modelled); the colour survives a reload and reset puts the starting colour back
  CHECK: node check-ui.cjs cases
  EXPECT: cases check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=909f0e18d4db/16 entries; EXPECT=matched; output-sha256=2bf1ef4e7ecd477800339a9f8f483b78ff4898c678de3a94db5cd59f1644b585; output-bytes=141

- [x] G17: he can upload an image onto the laptop screen and onto the phone screen from the tuner; it fills the screen without stretching, shows in the preview, survives a reload and a reset puts the starting screen back
  CHECK: node check-ui.cjs uploads
  EXPECT: uploads check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=74e1b0a3b82f/16 entries; EXPECT=matched; output-sha256=b8ac9a9e009b137638818dc6acc8dbbfe32a6a18db7d68ad6e9c92a006d1d790; output-bytes=136

- [x] G18: the card hover works in the prototype at every preview width with a pointer: in Dark a hovered card turns Neutral/050 with dark heading and tags, in Light it turns ink with light text, and it turns back when the pointer leaves
  CHECK: node check-ui.cjs hover
  EXPECT: hover check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=74e1b0a3b82f/16 entries; EXPECT=matched; output-sha256=980b0a7d5fd32bc7e5247b31bc68b25c4b62046c564b17ffae8d7ee1b4a45c8e; output-bytes=363

- [x] G19: a separate session was started on the Swipe repo to find digital, WebGL effects (distortion, pointer reactions, corners) for the grid and send its report back to this session, changing nothing in any repo
  EVIDENCE: manual, 11 Dec: session session_01NtNprp5nZQtpQDtEetecCd started on ritacompany/swipe (research only); its report reached this session by send_message the same hour (14 capture groups, five picks, ranked: pixel dissolve flip, corner dot grid, pointer speed chromatic split, cursor lit glitch texture, fluted glass backdrop); its record shows no unpushed work. Spot checked against Swipe: the six capture files it names exist, griflan and transform9 are in the captures it says, code/ holds only parallax-images.md, particle-scatter and cursor-spotlight are waiting in taste/INBOX.md.

Running list (his words, 11 Dec, later): the device should not follow the mouse on hover, just do an effect when the card is hovered; the View case study pill filled white so it reads over the laptop; a colour for the iPhone case (G16 has it); something weird at the top of the iPhone (the island showed as an outline and a dot).

- [x] G20: on hover the device no longer follows the pointer by default: it turns by its Turn sideways and grows by its Zoom on hover (set per device since 12 Dec) whatever the pointer does inside the card, drifts back when the pointer leaves, and Follows the pointer stays as an option that still tracks it
  CHECK: node check-ui.cjs hoverpose
  EXPECT: hoverpose check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=462876726570/16 entries; EXPECT=matched; output-sha256=1ebb878afb1ec13a12f4b8de444b37788238448c8817213526129768334dc931; output-bytes=141

- [x] G21: the View case study pill over a hovered card in Dark is filled white with its dark outline and dark label, so the laptop or phone under it does not show through
  CHECK: node check-ui.cjs pill
  EXPECT: pill check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=74e1b0a3b82f/16 entries; EXPECT=matched; output-sha256=749bc59e0cca1abfe57250c8ca06fc5e5a844be67a6d1418092ce4cf36ab0e9f; output-bytes=258

- [x] G22: the phone's Dynamic Island draws as one black pill over any screen picture (the welcome screen and an uploaded white picture), not an outline and a dot
  CHECK: node check-ui.cjs island
  EXPECT: island check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=74e1b0a3b82f/16 entries; EXPECT=matched; output-sha256=e52ff002b65b53dab83d528660a969a56884b1f7ab30a127efa0ef6f17ec5881; output-bytes=211

Running list (his words, 11 Dec, later): get rid of the top bar (Light, Dark, Fit, Desktop, Tablet, Phone) or let him hide it; put the laptop and the phone in separate tabs.

- [x] G23: no top bar above the preview; the panel has Laptop, Phone, Shared and Notes tabs; every laptop control is in Laptop and none in Phone, every phone control is in Phone and none in Laptop; the version and preview width sit in a closed Preview group in Shared; Saved and Send back sit at the foot of the panel and Send back works from there; the open tab survives a reload
  CHECK: node check-ui.cjs tabs
  EXPECT: tabs check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=3db5c4799f67/16 entries; EXPECT=matched; output-sha256=af364ffde822d0e7dd8e214f190c4deb3d8c6bbdc2891f06b48ed7f8b81472c4; output-bytes=331

Running list (his words, 12 Dec): custom controls for the phone's zoom effect apart from the laptop's effect settings.

- [x] G24: each device's tab has its own Hover group (Zoom on hover, Turn sideways, Turn up and down, Speed in, Speed back) and Shared keeps only the hover mode and what happens on leaving; a laptop zoom of 1.3 and a phone zoom of 1.05 typed in show as those scales on hover, each card zooming only its own device; his saved values from the shared hover carry into both devices on the next load
  CHECK: node check-ui.cjs perhover
  EXPECT: perhover check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=462876726570/16 entries; EXPECT=matched; output-sha256=530459306e3c51fbc95dd4e55ddb9fdc33f55ee02cace85122bf26b09255c045; output-bytes=292
