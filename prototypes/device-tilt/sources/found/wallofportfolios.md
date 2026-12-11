# Wall of Portfolios

Source walked on 11 Dec 2026. Gates: `wallofportfolios-GATES.md`.

## How the source works (checked)

- Tag pages live on `www.wallofportfolios.in` (the bare domain returns Not Found) and page with `?page=N`:
  3D has 10 pages (86 designers), Spline 1 page (5), Three.js 1 page (2). 91 designers in all, after overlap.
- There is no login wall. Each designer's page embeds their own site in an iframe (`class="styled-iframe"`), so the
  site link sits in the plain HTML. The "view" link on the page goes to the bookmarks list, not to the site.
  Six designers had no iframe; their site was the one outside link on their page.
- All 91 links are in `wallofportfolios-sites.tsv`; the 3D check results are in `wallofportfolios-probe.jsonl`
  (12 `3d`, 5 `maybe`, 73 `flat`, 1 unreachable).
- Screenshots of the candidates sent to Chadwick are in `wallofportfolios-shots/`.

## Candidates sent to Chadwick

| # | Site | What is in the card | Behaviour | Verdict | His answer |
|---|---|---|---|---|---|
| 1 | deanira.co | Rendered objects alone in each Selected Work card: boxed book, isometric laptop showing the project, red tube | Static images; hover lightens the card, laptop shifts a few pixels | match (rendered) | yes (12 Dec: "the only one that matches the brief") |
| 2 | saiyammarwah.com | Rendered phone on a purple plinth, rendered smartwatch, in the work cards | Autoplay looping video per card; no pointer response | match (rendered video) | no (12 Dec) |
| 3 | amishakhola.com | Rendered phone and laptop mockups staged in 3D scenes filling each work card | Static images; hover shows a tag pill, device does not move | match (rendered) | no (12 Dec) |
| 4 | hanosdesignarchive.vercel.app | Industrial design products (sharpener, rotomoulder, lamp) on a plain ground in Featured Projects cards | Static images | match (rendered or photo) | no (12 Dec) |
| 5 | kartikgoel.com | Side Quests row only: rendered castle, card deck and blob breaking out of the card top; main work cards flat | Static images | match (rendered, side row only) | no (12 Dec) |
| 6 | tarangvishwakarma.com | CGI products (mouse, perfume) floating in untitled masonry tiles | Stills in the top row, looping video below | match (rendered; tiles read as a reel) | no (12 Dec) |
| 7 | charnphivnil.com | Rendered tablet, open laptop on a striped plinth, game card, VR headset, one per Selected Works card | Not checked (behaviour unknown) | match (rendered) | no (12 Dec) |
| 8 | zainabkabira.com | Laptop, two phones and a smartwatch in rendered mockup scenes on a sofa or table | Cards fade in on scroll; devices do not move | match (rendered) | no (12 Dec) |
| 9 | dakshdesigns.space | Rendered phone pair and a hand-held tablet breaking out of the case study card edge | Not checked | match (rendered) | no (12 Dec) |
| 10 | darshandaiv.framer.ai | 3D renders in work cards: glass block stack, smartwatch, packaging, spaceship hull | Not checked | match (rendered) | no (12 Dec) |
| 11 | tanishq3d.framer.website | 3D artist: graphics card standing on white, car interior, speaker in Recent Works cards | Not checked | match (rendered) | no (12 Dec) |
| 12 | sydneyhong.com | 3D motion renders of a Hublot watch and a hair ribbon beside each Selected Work row | Not checked | match (rendered) | no (12 Dec) |
| 13 | kalashh.framer.website | Rendered package or book box floating on a magenta ground in Selected Work cards | Not checked | match (rendered) | no (12 Dec) |
| 14 | linpengwork.com | Visual Design section only: rendered camera set, orange toaster, book mockups; UX cards flat | Not checked | match (rendered, one section) | no (12 Dec) |
| 15 | avikshith.in | Untitled tiles on black, each a rendered product (phone back with dot display, mic) | Not checked | match (rendered; reads as a reel) | no (12 Dec) |
| 16 | choodiportfolio.framer.website | Small work cards, one industrial design product each (bowl device, lamp, box) | Not checked | match (rendered or photo) | no (12 Dec) |

## What his answers taught

Only deanira.co matched. What it has that the other fifteen lack: one object (a laptop, a boxed book) standing
alone, small and centred, on the card's own plain ground, with empty space around it, so the card reads as a frame
holding an object. Rejected: devices inside a staged scene that fills the card (amishakhola, zainabkabira,
charnphivnil), video clips (saiyammarwah), product photography (hanos, choodi), reels without project cards
(tarang, avikshith) and 3D that sits in only one side section (kartik, linpeng). Look for the deanira pattern in
the other sources.

## The sweep of the 73 sites the code check called flat

The code check cannot see rendered 3D, and five of the first six candidates were rendered, so all 73 `flat` sites were
screenshotted at desktop width and looked at by eye (contact sheets, first 6,000 px of each page). Candidates 7 to 16
came from this sweep. Two pages did not show their work: jayeshseth.com sits behind a "Private content" password
page, and jiwonyarea.com rendered blank in headless Chrome. The rest show flat cards (screenshots, photos, phone
mockups drawn flat) or the near misses listed below.

## Near misses (3D present, but not an object standing in a work card)

| Site | What the 3D is | Verdict |
|---|---|---|
| emishovictor.com | "Spatial Mode" button turns the whole project grid into cards floating in 3D space (react three fiber); the cards themselves stay flat | near miss |
| stilladjustingpadding.framer.website | A small 3D wax seal sits on top of each flat screenshot card | near miss |
| himanshushakit.com | The whole site is one three.js room with a laptop on a desk; headless Chrome got the "turn on graphics acceleration" screen | near miss |
| ayushdhibardesigns.framer.website | Spline scene: a 3D device and books float beside the scrolling story, not in cards | near miss |
| trishikhamavuram.framer.website | three.js suitcase with travel objects in the hero | near miss |
| gobisiva21.framer.website | Spline character in the hero; web work cards are flat browser frames | near miss |
| shubhjadiya.pages.dev | three.js blueprint drawing in the hero | near miss |
| harindesign.framer.website | Spline canvases near the footer; work cards are flat logo tiles | near miss |
| manthanthool.me | "Court Vision 3D" card is a three.js project, but the card shows a flat screenshot of it | near miss |
| hyunbarng.com | A rendered device in a framed hero panel; Featured Works cards are full bleed photos | near miss |
| navaminataraj.framer.website | 3D cartoon avatar in the hero | near miss |
| anupamalhotra.framer.website | Cards are full bleed 3D illustrated posters, not an object in a frame | near miss |
| devashish.design | Floating 3D cubes in the background between sections | near miss |
| meghanrose.design | Two of eleven tiles are full bleed 3D art (chrome sculpture, toy still life), not an object in a frame | near miss |

## Checked, no 3D in cards

| Site | Note | Verdict |
|---|---|---|
| sparshpaliwal.com | One work row holds a WebGL shader canvas (a blue gradient), no object; the rest are flat screenshots | no 3d in cards |
| saket.works | A 32 px WebGL canvas by the logo; cards are flat app screens | no 3d in cards |
| shreyansh.io | Proxy refused the connection (502 on the tunnel) from this container; not looked at | unreachable |
