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
| 1 | deanira.co | Rendered objects alone in each Selected Work card: boxed book, isometric laptop showing the project, red tube | Static images; hover lightens the card, laptop shifts a few pixels | match (rendered) | waiting |
| 2 | saiyammarwah.com | Rendered phone on a purple plinth, rendered smartwatch, in the work cards | Autoplay looping video per card; no pointer response | match (rendered video) | waiting |
| 3 | amishakhola.com | Rendered phone and laptop mockups staged in 3D scenes filling each work card | Static images; hover shows a tag pill, device does not move | match (rendered) | waiting |
| 4 | hanosdesignarchive.vercel.app | Industrial design products (sharpener, rotomoulder, lamp) on a plain ground in Featured Projects cards | Static images | match (rendered or photo) | waiting |
| 5 | kartikgoel.com | Side Quests row only: rendered castle, card deck and blob breaking out of the card top; main work cards flat | Static images | match (rendered, side row only) | waiting |
| 6 | tarangvishwakarma.com | CGI products (mouse, perfume) floating in untitled masonry tiles | Stills in the top row, looping video below | match (rendered; tiles read as a reel) | waiting |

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
| meghanrose.design | Two of eleven tiles are full bleed 3D art (chrome sculpture, toy still life), not an object in a frame | near miss |

## Checked, no 3D in cards

| Site | Note | Verdict |
|---|---|---|
| sparshpaliwal.com | One work row holds a WebGL shader canvas (a blue gradient), no object; the rest are flat screenshots | no 3d in cards |
| saket.works | A 32 px WebGL canvas by the logo; cards are flat app screens | no 3d in cards |
| shreyansh.io | Proxy refused the connection (502 on the tunnel) from this container; not looked at | unreachable |
