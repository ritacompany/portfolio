# Fix: the rebus reference clips skipped

Status: not verified

## Evidence
Bad output: Chadwick, 22 Dec: "why is it like skipping?" `node docs/rebus/motion-sources/smooth.mjs` on the first clips: "SKIPS uxerflow.mp4 frozen 12 of 187 moving frames", "SKIPS buenaTop.mp4 frozen 14 of 248", 6 of 11 clips in all. gass.mp4 held each frame for a full second.
Expected: every frame of movement present at 30 frames a second.

## Chain
Input: yes, the live pages loaded and moved.
Instruction: the brief asked for frames to be checked for loaders and blank pages. It said nothing about dropped frames.
Loaded: yes, the brief was in the session.
Conflict: none found in: the brief, tool-defaults, .claude/motion-rules.md
Enforcement: nothing. The page check only counted at least five different frames.
Check: a frozen frame count on each clip, which did not exist.

## Causes
- Cause 1: recording in real time on a computer with no graphics card, which could not draw 30 frames a second | For: frame logs show 24 to 51 frames a second on average with gaps of 300 ms and more | Against: none
- Cause 2: compression dropped frames | For: clips were cut to 24 frames a second | Against: the gaps are already in the raw frame times before compression
- Cause 3 (GASS only): the site's bot check, which left eight frames from a contact sheet | For: later visits show "Failed to verify your browser" | Against: none
History: none for this failure
Chosen cause: cause 1, plus cause 3 for GASS. The raw frame times show it directly.

## Layer
Layer: 2
Why not earlier layers: 1, nothing conflicts.
Replaces: n/a

## Check
Check: `node docs/rebus/motion-sources/smooth.mjs <clips>`
Result on bad output: FAIL, 6 clips skip

## Change
Files changed: docs/rebus/motion-sources/record.cjs (holds the page's clock and moves it 1/30 s per frame), smooth.mjs, sources.json, page.html, check.mjs. The GASS clip is removed and shown as a still.
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done in a separate context. The new recorder was run in the same session on ten sites.
Before: "SKIPS uxerflow.mp4 frozen 12 of 187 moving frames"
After: "smooth uxerflow.mp4 frozen 0 of 205 moving frames"
Check result after: see Unverified for the one clip the check still flags
Second case: "smooth geoform.mp4 frozen 0 of 176 moving frames"
Enforcement test: n/a

## Report
Unverified: no fresh session has run the recorder. The check still flags buena.mp4 (8 of 326). All of its repeats fall while the words are still and only the site's own slower video plays, and none fall during scrolling.
