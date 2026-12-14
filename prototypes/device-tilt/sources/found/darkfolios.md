# Darkfolios

Source: darkfolios.com, 61 pages rendered on 11 Dec 2026. 720 unique sites collected (counts per page are in
`darkfolios-pages.json`), every one run through the 3D check (`darkfolios-results.jsonl`): 65 flagged 3d, 44 maybe,
577 flat, 34 unreachable. Each flagged site was opened in a browser, scrolled, and its 3D surfaces located by size and
position; every surface that was not a full width hero or background was screenshotted and looked at. What was seen
for each is in `darkfolios-looked.json`.

Limit: the 3D check reads code, so rendered 3D images in cards on the 577 flat sites are not seen. Candidate 2 was
found only because its page also loaded three.js for an unrelated effect.

## Candidates

| Site | What is in the card | Behaviour | Screenshot | His answer |
|---|---|---|---|---|
| https://www.mikkelkoster.com/ | Live three.js monitor showing the product UI, one per Selected work card (3 cards) | Swings from a close tilt to front-on with its stand as you scroll | `darkfolios-mikkelkoster.jpg` | waiting |
| https://chriskalafatis.com/ | Rendered product shots: a standing phone, a coffee bag, a window AC unit (3 project cards) | Static images | `darkfolios-chriskalafatis.jpg` | waiting |


## Against the pattern he picked

Relayed from his Wall of Portfolios verdicts (only deanira.co was a yes): one object, such as a laptop or a boxed
book, standing small and alone on the card's own plain ground. Not a device in a staged scene that fills the card,
not video, not a reel. Rendered or live both fine. His own answers in this chat win over this reading.

- mikkelkoster.com: likely no. The monitor fills the card, cropped close for most of the scroll; it only shows whole
  with its stand at one point, and even then it nearly fills the frame.
- chriskalafatis.com: likely no. The coffee bag and AC unit sit in staged scenes that fill the card. The phone card
  is the closest: one phone on a dark ground, but it fills most of the card height.
- The 7 near misses rechecked: none fits. None has an object standing alone on a card; they are image planes, shader
  effects, decorations or 3D outside the work cards.

## Near misses

- https://www.93grados.com/ : Agency site; a 3D thermometer in a content section, not a card
- https://noff.me/ : 3D cloth flag in a framed block beside the bio, not a work card
- https://www.jackelder.design/ : Spline scenes in the hero and a 3D hand in the contact section; project cards are flat photos
- https://www.andreasantonsson.dev/ : Full width work slides: a flat project image on a WebGL plane that tilts in perspective; no object
- https://www.scalzodesign.be/ : Work cards use a WebGL pixel shader over flat project images; the shapes are images, not objects
- https://yasingenc.net/ : Draggable 3D skill cubes in a skills section, not work cards
- https://slrncl.com/ : 3D terrain in a framed block beside a list of jobs and writing, not a work card

## Flagged, not a match

- https://uxdeepak.com/ : Full width glow background behind the intro; work cards are flat
- https://www.sujitpradhan.com/ : 3D in the hero; media cards are flat photos
- https://www.kaushikmurali.com/ : Craft cards show front-on phone videos, flat; Spline is in the bundle but no scene on the home page
- https://uxurvashi.framer.website/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://elliott.mangham.dev/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.pixelmatters.com/ : Agency site; canvas is a decorative ring behind a service panel
- https://www.heatbureau.com/ : Agency site; full width fingerprint background effect
- https://naya-studio-dubai.webflow.io/ : Agency site; flowers 3D background in a services band
- https://www.dorianlods.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://meet.framer.media/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://cp-agency.eu/en : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://iverson.inc/ : 3D chrome logo in the footer
- https://www.sunhung.net/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.savoirfaire.nyc/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://williamle.design/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://darshitapatankar.framer.website/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://harindesign.framer.website/ : Fireworks canvas in the closing section; project cards are flat videos
- https://jineshb.me/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.venkateshbr.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://nalaprasad.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://johnjattoh.co.uk/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.priyaty.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.osaodiase.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://junji-yamazaki.design/ : Liquid metal shader tiles inside the hero type
- https://www.joseph-san.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.joshw.io/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://arkon.digital/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.thomasbarrial.dev/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.thibaut.cool/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://kaveensrikanthan.framer.website/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://caboodle.studio/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.logotomia.net/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://shreytrivedi.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://festina.vc/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://ayaneshu.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://cameronwarnickdev.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://jonbrito.dev/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://jessemartinezdesign.com/ : Wireframe green 3D shapes as decoration in hero and contact
- https://thomascorneteau.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://flowen.me/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://junplaylist.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://yinger.dev/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://evanbacon.dev/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.jkane.co/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.aboutluca.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://portfolio.kakechimaru.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://www.lucaslichner.de/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://nicholaslavella.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://wesztyweb.com/ : Full screen 3D navigation scene, no work cards
- https://essams.com/ : Small wireframe gem icon in the hero line
- https://nhtoby.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
- https://eliastinchon.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.thecontentnerd.com/ : Small decorative canvas near the testimonials, no 3D object
- https://artemiilebedev.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://jessicamillearchitecte.com/ : No 3D surface on the home page after scrolling (library only in the bundle)
- https://www.morenodd.com/ : 3D canvas only in the hero or as a full width background (judged by canvas size and position; mid page ones viewed)
