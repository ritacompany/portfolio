# Scrolling with a mouse wheel

30 December 2026. Why the site feels wrong with a mouse wheel, what others do and what to do about it. Nothing under
`site/` has changed. The page to feel it on is built from `prototypes/wheel-scroll/`.

## The answer

Give the mouse wheel weight. A flick goes as far as it does today, but the page takes its time: it eases into the move, never passes a top
speed and settles slowly. A trackpad, a finger, links and the keyboard keep today's scroll.

It is one small file on top of the Lenis we have, `prototypes/wheel-scroll/src/wheel-scroll.js`, with the same numbers for every page:

| Setting | Start from | What it changes |
| --- | --- | --- |
| Top speed | 2.5 screens a second | how long a flick takes, never how far it goes |
| Weight | 5 of 10 | how slowly it gets going and settles (1 is light) |
| Distance | 100% | how far a flick goes |

The numbers are a judgment to be felt, not a finding: no source gives one.

Where the settings stand: Chadwick sent back top speed 4, weight 5 and distance 100% on 30 December and said "this is starting to work". They are not final:
they still want to set them against the turning laptop, which is now on the tool's Home page.

## The first try was wrong

The first version, felt by Chadwick on 30 December, held the speed by cutting how far a flick could go. Their words: "it's not actually adjusting
the speed. It's just adjusting like how far a scroll goes" and "it doesn't have that like resistance feel". They were right. It was tested for a limit
on speed and for one notch keeping its distance, never for a whole flick keeping its distance. `checks/distance.mjs` now holds that.

## What their mouse sends

Read from the tool while they tried it: a notched wheel in Chrome on a Mac. One flick is 2 to 6 events in about a tenth of a second, each bigger than
the last (4, 47, 202, 302 and 342 px in one of them), mostly 400 to 1,390 px in all, then about half a second of nothing. All 28 flicks were read as a mouse. They are kept in `checks/own-mouse.json`.
On average one of those flicks, in their window:

| | Distance | Half way in | 90 percent in | Fastest flick |
| --- | --- | --- | --- | --- |
| Today | 785 px | 0.19 s | 0.46 s | 10.4 screens a second |
| New | 785 px | 0.50 s | 1.00 s | 2.2 |

## The cause

**Nothing limits how far a flick can pile up.** Lenis adds every notch to a target and then moves about a tenth of what is left on each
frame. The more you pile up, the faster it goes. On a hard flick (12 notches of 400 px, 25 ms apart) at 1440 by 900:

| Page | Today, fastest | New, fastest | Today, distance | New, distance |
| --- | --- | --- | --- | --- |
| Haven | 14.7 screens a second | 2.4 | 5.3 screens | 3.4 |
| Framework | 14.5 | 2.4 | 5.3 | 3.4 |

That made up flick is over three times their hardest one, so it meets the one place distance is still dropped: a pile of more than three screens. Home is too short to show it: the same flick hits the end of the page.

**The motion rides on the scroll.** The site has these moves drawn straight from the scroll position, so they play at whatever speed the
page moves:

| Page | What moves | File |
| --- | --- | --- |
| Home | the about panel closing, the navbar leaving and the footer arriving | `site/js/about-accordion.js` |
| Framework | the laptop, which rises into place then outruns the page by 85 percent | `site/js/mondai-motion.js` |
| Haven | the chat phone travelling down the page while it turns, then its hold | `site/haven/chat-rotate.js` |
| Haven | the feedback block holding the screen | `site/haven/haven.css` |
| Haven, phone size | the quiz phone rising | `site/haven/quiz-float.js` |

Text fades, picture reveals, the Haven journey row, the feedback line and the quiz labels run on their own time once they come on screen. Their speed never
changes, but a fast page starts several at once.

**A wheel also starts with a jolt.** Lenis moves fastest on the first frame after a notch and slows from there. Fingers on a trackpad speed up and slow down
by themselves, so it never shows. Notches do not, so each one is a small kick.

**What this does not prove.** A recorded trackpad flick moves today's page even faster, 12 to 25 screens a second, and Chadwick does not
complain about that. So speed alone may not be the whole story: the kicks and the stop and go between flicks are likely part of it, and the new
scroll changes both.

## What a page can know about the mouse

- In Chrome on a Mac a wheel sends `[event deltaY]` times 40 pixels, already sped up by macOS, with no upper limit in the code. A trackpad sends its own pixels. ([Chromium, mac event builder](https://github.com/chromium/chromium/blob/main/components/input/web_input_event_builders_mac.mm))
- One slow notch is about 4 px. In a real recording from 2020 the same wheel climbed from 4 to 227 px as it sped up. ([wheel-gestures recordings](https://cdn.jsdelivr.net/npm/wheel-gestures@2.3.0/src/test/fixtures/simple-mouse-continuous-horizontal/mac-chrome.json))
- Chrome tells them apart for us: a wheel's `wheelDelta` counts notches in 120s, a trackpad's is three times its pixels. In Safari both are three times, so that well known test fails there. ([Chromium](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/events/wheel_event.cc), [WebKit](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/dom/WheelEvent.cpp))
- In Safari a wheel's pixels come in odd fractions such as 4.000244 and a trackpad's do not, in the recordings we have.
- A Magic Mouse takes the same path as a trackpad, so it keeps today's scroll. (Chromium's own comment in the same file.)
- A maker of Lenis wrote in 2023 that "it's impossible to detect such things", and an answer posted there this month points to `wheelMultiplier` and `virtualScroll` instead. ([issue 131](https://github.com/darkroomengineering/lenis/issues/131)) That holds for certainty. A good guess is enough here, because a wrong one costs little: when unsure we treat it as a trackpad, which is today's scroll.

Our sorter read all eight recordings right: mice in Chrome, Safari and Firefox on a Mac and in Chrome on Windows, trackpads in Safari and Chrome on a Mac.

## What others do

- **Lenis** has no limit on size or speed in 1.1.20 or in 1.3.32, the newest release. Updating would not fix this. Both let a page change an event before it is used, through `virtualScroll`. ([README](https://github.com/darkroomengineering/lenis/blob/main/README.md))
- **GSAP ScrollSmoother** sets a catch up time and a speed multiplier. No top speed found. ([docs](https://gsap.com/docs/v3/Plugins/ScrollSmoother/))
- **Locomotive Scroll** 5 is Lenis underneath. Version 4 has no limit either.
- **lusion.co** cuts every event to 200 px. **igloo.inc** limits the velocity in its own scroller. An old Lenis option, still in metalab.com's code, cut events to 100; whether they turn it on could not be told.
- **lenis.dev, cuberto.com, locomotive.ca and dennissnellenberg.com** run a plain smooth scroll with no limit seen.
- None of the code read limits the speed of the page itself. That is the part we add.

## What people dislike

- NN/g calls it scrolljacking when a site changes the speed or direction of scrolling, and quotes someone saying "That was a full swipe, and it moved nowhere". ([Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)) The first version did exactly that. It is why a flick now keeps its distance.
- WCAG asks that people can turn off motion they do not need. ([2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)) With less motion on, the site has no smooth scroll at all, as today.
- No solid source was found on smoothing that feels like lag.

## Ideas left out

- **Smoothing the animations on their own clock** (GSAP calls it `scrub: 1`). It would lag behind the blocks that hold the screen: the about panel could still be half open when its section lets go. Calming the page calms everything on it.
- **Cutting how far a flick goes**, by event or in all. Tried and felt wrong: see The first try was wrong.
- **A lower wheel multiplier.** It makes gentle scrolling slow too, and on a Mac one slow notch is only 4 px already.
- **Handing the wheel back to the browser.** Chrome on a Mac does not smooth a wheel unless a system setting says so, and the motion would step with every notch.
- **A slower setting for everyone** (0.075 and 0.9, picked on 2 December and paused on 8 December). It slows the trackpad too and still has no limit.

## How it works

The page wants a speed that grows with the distance left and levels off at the top speed. Its real speed follows that with a short lag, which is
the soft start. A little constant speed at the end stops the last pixels from crawling. A notch the other way drops what was left. Only a pile of
flicks more than three screens ahead is trimmed, so the page does not run on for seconds after the hand stops.

## What was checked

`node prototypes/wheel-scroll/checks/<name>.mjs`, all on the real pages or real recordings:

- `trackpad`: four trackpad recordings land on the same pixel at every frame as today. Forty made up spins, with events up to 1,500 px, never pass the limit.
- `distance`: their own 28 flicks. Top speed and Weight change the time and never the distance.
- `speed`: the Haven and Framework table.
- `still-works`: links, a link clicked mid flick, the about panel, the end of the page, the menu lock, pinch, the week carousel, Haven's phone and hold, a finger and less motion.
- `tool`: the page to feel it on, at five sizes, their own window included, in full screen and with the controls folded.

Not checked: a real Mac, Safari or Firefox. Those need Chadwick's hand. The outside claims were opened a second time at their source by the session that
wrote this page, not by someone independent: the repo's limit of three helpers a turn was reached. lenis.dev, cuberto.com, locomotive.ca and
dennissnellenberg.com rest on one reading.

## Putting it on the site, after a yes

1. Add the file as `site/js/wheel-scroll.js` with the numbers they settle on.
2. Load it after Lenis on Home, Haven, Mondai and Framework and call `WheelScroll(lenis)` where each page makes its Lenis (`home-motion.js:64`, `haven.js:16`, `mondai-motion.js:303`). The settings then live in one place.
3. `site/js/motion.js` makes a fourth Lenis with a different setting. Only one motion lab page loads it, so it changes nothing on the site.
4. Run the checks again on the finished pages.
