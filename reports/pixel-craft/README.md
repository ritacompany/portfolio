# Why our pixels look like boxes, and what to do instead

28 December 2026. Test code is in `test/`, pictures in `shots/`, quotes and links in `claims.json`, gates in `GATES.md`.

## The short answer

Every block in our work is drawn as its own object. It has its own edge, its own tint and its own height, so the eye counts blocks before it sees a laptop. People who get strong results do the reverse: they settle the form, the light and a few large areas of colour first, then let pixels show only at the edges of those areas.

Code can do this. Of the three new versions here, the best draws the laptop as a small picture with a fixed set of colours.

## Why it happens

I looked straight at the screen of F and measured every border between two neighbouring blocks. A border counts as seen when the colour jumps by more than 5 on a standard colour difference scale. The mark and the broken corner were left out, because their edges should show.

| Version of the screen | Borders you can see | Typical strength |
|---|---|---|
| F now | 100% | 66.9 |
| F without gaps | 100% | 12.3 |
| F without random tint | 100% | 68.5 |
| F without random depth | 100% | 66.8 |
| F without rounded edges | 100% | 60.8 |
| F with only gaps | 100% | 64.3 |
| F with only rounded edges | 100% | 9.8 |
| F with only random tint | 32% | 2.2 |
| F with only random depth | 5% | 0.0 |
| F with all four off | 0% | 0.0 |
| B now | 100% | 29.6 |
| B without random tint | 100% | 23.0 |
| B nearly square | 54% | 8.0 |
| B nearly square, no tint | 0% | 2.4 |

The suspected causes were partly right, and an important one was missing. Two things draw the whole grid by themselves: the gap round each block, which is by far the loudest, and the small rounded edge on every block, which nobody had named. Random tint is weaker. Alone it makes a patchwork, with about a third of the borders showing. Random depth hardly shows when you look straight on, though at the card's angle it can still add small shadows.

This is why removing only one of them changes nothing you can see: another still draws the grid. In B the rounding does most of the damage and the tint does the rest.

Taking all four away is only half the job. F then becomes a flat green panel with a stepped mark: no boxes, but no form or light either (`shots/cause-f-with-all-four-off.png`). It still needs large shapes of tone, which is what the new versions add.

C and D have different faults:

- C, dithered: there are no blocks here. Dots cover every surface at full strength, and red, green and blue are each rounded separately, so stray pink and white dots appear. In the code the dot pattern is fixed to the screen and not to the laptop, so it should crawl as the laptop turns. I read that in the code and did not film it.
- D, retro: it does not have the box problem. It mixes two pixel sizes, a coarse texture on the case and a finer picture grid over it, so it looks muddy. Its 1.5 pixel setting is also not a whole number on ordinary screens, which makes some pixels wider than others.

The CHDWCK pixel break has the same root, going by its code: every 4 px block picks its own direction, speed and size. I did not rebuild it.

## What the craft says

**Work in clusters.** One long running pixel art tutorial calls a lone pixel noise and says [the cluster is the unit you design with](https://pixeljoint.com/forum/forum_posts.asp?TID=11299). Derek Yu's test is to squint: [a few large clusters of light and dark should still show](https://www.derekyu.com/makegames/pixelart.html). Raymond Schlitter says of brick walls that [drawing every brick is noisy](https://slynyrd.com/blog/2018/2/15/pixelblog-2-texture) and takes away from the form. Our green screen is that brick wall.

**Start with the silhouette and let colour describe the form.** One voxel artist [checks a single colour silhouette first](https://80.lv/articles/approaching-voxel-pixel-art). Another says [the colours must define the shapes](https://80.lv/articles/using-voxels-for-simple-dioramas). Good ramps [turn in hue as they lighten](https://slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes); ours were one green mixed with white or dark green at random.

**A grid should show where a form steps.** Inside a flat area it should vanish. A Codrops voxel tutorial says it opened [small gaps between blocks for clarity](https://tympanus.net/codrops/2026/01/05/how-to-create-a-pixel-to-voxel-video-drop-effect-with-three-js-and-rapier/) in an explanatory picture. We ship that diagram as the finished look.

**In 3D, make one body.** Touching faces can be [merged into larger ones](https://0fps.net/2012/06/30/meshing-in-a-minecraft-game/), with [shade added in the corners](https://0fps.net/2013/07/03/ambient-occlusion-for-minecraft-like-worlds/). The same grid can take [a smooth skin](https://0fps.net/2012/07/12/smooth-voxel-terrain-part-2/), and blocks can be [blended so the parts stop showing](https://iquilezles.org/articles/smin/).

**Or draw the model small.** Dead Cells renders simple 3D models [very small and without smoothing](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-). David Holland adds one pixel edges [from depth and surface direction](https://www.davidhol.land/articles/3d-pixel-art-rendering/) and snaps the camera to the grid to stop pixels creeping.

**Keep dots on a short leash.** The common Bayer pattern leaves [lines you can clearly see](https://momentsingraphics.de/BlueNoise.html). Dots fixed to the screen [have no connection to the scene](https://dukope.com/devlogs/obra-dinn/tig-32/), so they swim when it moves; Lucas Pope spent three devlog posts on this for Obra Dinn. Rune Johansen's method makes [dots stick to surfaces](https://raw.githubusercontent.com/runevision/Dither3D/main/README.md) and keep their size.

## How people get strong results from Claude

What I could see on the page:

- [A voxel turtle island](https://www.tripo3d.ai/3d-prompts/voxel-sky-turtle-threejs-scene), labelled Opus 5.5. The first attempt has large equal blocks, flat light and a visible grid: our problem. The final one has far smaller blocks, shade between them, warm light and a strong silhouette. The prompt asks for [soft shadows and voxel ambient occlusion](https://www.tripo3d.ai/3d-prompts/voxel-sky-turtle-threejs-scene) by name. The page does not say how many rounds came between.
- [Codixel](https://raw.githubusercontent.com/mankidev/codixel/main/README.md), a Claude Code skill, shows a dragon drawn from nothing beside one made from a reference. The second is much better. It also shows one sphere four ways, and the best keeps [dots only where two flat colours meet](https://raw.githubusercontent.com/mankidev/codixel/main/README.md). The Drawn version uses that idea.

What people say works, which I did not see proven side by side:

- One pixel art skill calls its [render, look, criticise and fix loop](https://raw.githubusercontent.com/Gamezxz/pixel-art-studio/main/SKILL.md) its entire quality engine, with two or three passes at least.
- Hugo Duprez asks for [5 to 10 first drafts](https://www.spritefusion.com/blog/how-to-make-good-pixel-art-effects-with-claude), picks one, then refines it for hours.
- Anthropic suggests giving Claude something to check against, such as [a screenshot beside the mockup](https://code.claude.com/docs/en/best-practices).

The evidence is thin. These are makers showing their best work, and I found no fair test of one method against another. The things they share are a real reference, looking at the render, several rounds and naming the light and shading they want.

## Good examples, and what each does that ours does not

| Example | Seen or read | What it does |
|---|---|---|
| [Return of the Obra Dinn](https://dukope.com/devlogs/obra-dinn/tig-32/) | Seen, still | Two colours, clean outlines and dots only in the shading, so forms read at once |
| [Paper's dithering shader](https://shaders.paper.design/dithering) | Seen running | 2 px dots on a sphere. Light makes the ball; dots only carry the fade |
| [Codixel's sphere and dragon](https://raw.githubusercontent.com/mankidev/codixel/main/README.md) | Seen, stills | Flat bands of tone with a narrow strip of dots between them |
| [The turtle island](https://www.tripo3d.ai/3d-prompts/voxel-sky-turtle-threejs-scene) | Seen, stills | Blocks are small against the form, with shade in the joins |
| [Dead Cells](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-) | Read | A 3D model drawn at sprite size |

This part is weaker than you asked for. Codrops shows a human check to automated browsers, so I read its articles but could not see its demos. I found no portfolio site I could open and confirm as a strong pixel example.

## The test: F's screen and corner, drawn four ways

Each version uses the same card, pose, camera and hover. All 32 pictures are in `shots/`: card size and enlarged, at rest and hovered, dark and light.

| Version | How it is made | Borders seen | Verdict |
|---|---|---|---|
| F now | A wall of separate blocks | 100% | Boxes everywhere |
| Carved | One voxel body with only its outer faces drawn. The corner breaks into joined clusters | 3% | The screen works. The corner reads as broken shards with stepped edges, but some small pieces still look like boxes. Fine seams show in the last moment before it closes |
| Drawn | A smooth model drawn as a small picture: five tones per colour, lit edges, dots only between tones | 4% | The best of the three. It reads as one drawing, and the corner breaks into flecks. Enlarged, you see pixels, as you should. Shallow edges have a few uneven steps |
| Melted | F-sized blocks blurred into one soft skin | 2% | No boxes, but it looks like a soft toy. Hovered, nothing digital is left. The broken corner looks lumpy |

The share is counted in each version's own unit: a block for F, Carved and Melted (64 borders for Melted, so that figure is rough), and a drawn pixel for Drawn.

## Checklist

For Claude, before showing any pixel, voxel or dithered work:

1. Find one real reference and write down its smallest unit, number of colours and where its dots sit.
2. Fill the shape with one colour. If you cannot name the object, fix the shape first.
3. Pick one light direction and three to five tones per colour. Turn the hue as they lighten.
4. Choose the unit from the form: at least 100 units across the main object, or few enough that every one is placed on purpose.
5. Never give a block its own gap or rounded edge, and never a random tint or height. Colour comes from where it sits on the form.
6. Merge touching blocks into one body. Shade the inner corners.
7. Put dots only in a narrow strip where two tones meet, and tie them to the object so they move with it.
8. Use one pixel size, in whole screen pixels.
9. When something breaks apart, break it into clusters that move together, small ones furthest out.
10. Render it at real size and enlarged, at rest, halfway and at the end, on every ground it sits on. Squint. If you notice units before the object, it has failed.
11. Do at least three rounds of look, criticise and fix before anyone sees it.

The figure in step 4 is my judgment from these tests, not a sourced rule.

## Recommendation

Replace F with the Drawn version. It has the digital feel without perfect line work or realism. It also still looks digital when the corner closes, which Melted does not.

What would change this: if you dislike seeing pixel steps along the edges, take Carved and spend another round on its corner.

Code gets close but does not match a pixel artist on the long shallow edges. Because the laptop only moves between two poses, an artist could clean up about a dozen frames by hand and the card could play them. I would only do that if those edges bother you on the real card.

For type, the same rule applies: let CHDWCK break into joined clusters that share a direction, and keep single pixels for the far edge. That is untested.

## Not proven

- No independent agent checked the claims. The project's agent limit refused every launch in this session. `test/claims.mjs` reopens each page and confirms the quote is there, but it does not judge whether the claim follows from it.
- I saw still frames at five points of the hover, not live motion on a real phone or laptop. Speed on a real device is not measured.
- I checked one phone width by eye (390), for Drawn only.

## Sources

Every link above is a page I opened. `claims.json` lists each claim with its exact quote, author and link.
