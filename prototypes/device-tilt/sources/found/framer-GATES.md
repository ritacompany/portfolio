# Gates: Framer gallery source

OWNS: prototypes/device-tilt/sources/found/framer*, prototypes/device-tilt/sources/found/framer/**

Scope: every search term in PLAN.md section 1 is run on the Framer gallery, every live site is put through the 3D check, every flagged site is looked at by eye, and every candidate is sent to Chadwick and recorded with his answer in found/framer.md, until about 200 sites are checked or he says stop.

- [x] G1: all six plan search terms were run and each returned entries
  CHECK: node framer-check.mjs terms
  EXPECT: terms check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=77b46e77a925/16 entries; EXPECT=matched; output-sha256=fce754157bc33684c380f92bf8c0b63509e3d30cf5ba8995e5c7b5c3340ec70d; output-bytes=19

- [x] G2: every site the 3D check flagged is named in framer.md with what was seen
  CHECK: node framer-check.mjs looked
  EXPECT: looked check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=77b46e77a925/16 entries; EXPECT=matched; output-sha256=82ad7f146396c2fb5e132c3ad5534a061bbfa0b82e586afb3fa0a5f6867b7576; output-bytes=33

- [x] G3: every candidate in framer.md was sent, has a screenshot on disk and an answer field
  CHECK: node framer-check.mjs candidates
  EXPECT: candidates check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=77b46e77a925/16 entries; EXPECT=matched; output-sha256=1ac706245e89283d9ae734de85331c34d91c52a6da321c41a49affbe87cf4f16; output-bytes=28

- [x] G4: the stopping rule is met: about 200 sites checked, or he said stop
  CHECK: node framer-check.mjs stop
  EXPECT: stop check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=77b46e77a925/16 entries; EXPECT=matched; output-sha256=1a799c0e81f7217fb88cf91067703cdadb6229846f5f13701b26c3fa8b43e74a; output-bytes=32
