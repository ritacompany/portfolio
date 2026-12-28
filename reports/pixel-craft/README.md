# Why our pixels look like boxes, and what to do instead

28 December 2026. Test code is in `test/`, pictures in `shots/`, quotes and links in `claims.json`, gates in `GATES.md`.

## The short answer

Other people do get far better results, and they use things we have not tried. The closest match to our laptop is [Pixel Plays](https://raw.githubusercontent.com/amirmushichge/pixel-plays/main/README.md): small 3D scenes turned into pixels live in the browser. The strongest pictures I found with a Claude skill behind them come from [pixelcore](https://raw.githubusercontent.com/xikhar/pixelcore/main/README.md).

Our boxes come from drawing every block as its own object, with its own gap and edge. The craft advice points the other way: settle the form, the light and a few large areas of colour first.

My three hand coded tests remove the boxes, but none is as good as those two. A fourth, made in Blender after Chadwick asked about it, beats all three. The best route is simpler still: modify the laptop already on the site. See the two Blender sections.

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

Removing only one still leaves every border visible, because another one draws it. In B the rounding does most of the damage and the tint does the rest.

Taking all four away is only half the job. F then becomes a flat green panel with a stepped mark: no boxes, but no form or light either (`shots/cause-f-with-all-four-off.png`). It still needs large shapes of tone, which is what the new versions add.

C and D have different faults:

- C, dithered: there are no blocks here. Dots cover every surface at full strength, and red, green and blue are each rounded separately, so stray pink and white dots appear. In the code the dot pattern is fixed to the screen and not to the laptop, so it should crawl as the laptop turns. I read that in the code and did not film it.
- D, retro: it does not have the box problem. It mixes two pixel sizes, a coarse texture on the case and a finer picture grid over it, so it looks muddy. Its 1.5 pixel setting is also not a whole number on ordinary screens, which makes some pixels wider than others.

The CHDWCK pixel break has the same root, going by its code: every 4 px block picks its own direction, speed and size. I did not rebuild it.

## What the craft says

**Work in clusters.** One long running pixel art tutorial calls a lone pixel noise and says [the cluster is the unit you design with](https://pixeljoint.com/forum/forum_posts.asp?TID=11299). Derek Yu's test is to squint: [a few large clusters of light and dark should still show](https://www.derekyu.com/makegames/pixelart.html). Raymond Schlitter says of brick walls that [drawing every brick is noisy](https://slynyrd.com/blog/2018/2/15/pixelblog-2-texture) and takes away from the form. Our green screen is that brick wall.

**Start with the silhouette and let colour describe the form.** One pixel and voxel artist [checks each sprite as a one colour silhouette first](https://80.lv/articles/approaching-voxel-pixel-art). Another says [the colours must define the shapes](https://80.lv/articles/using-voxels-for-simple-dioramas). Good ramps [turn in hue as they lighten](https://slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes); ours were one green mixed with white or dark green at random.

**My own rule from the tests: let a grid show where a form steps, and hide it inside flat areas.** A Codrops voxel tutorial says it opened [small gaps between blocks for clarity](https://tympanus.net/codrops/2026/01/05/how-to-create-a-pixel-to-voxel-video-drop-effect-with-three-js-and-rapier/) in an explanatory picture. Ours looks like that diagram.

**In 3D, make one body.** Shared shading does this: [shade in the inner corners](https://0fps.net/2013/07/03/ambient-occlusion-for-minecraft-like-worlds/), [a smooth skin over the grid](https://0fps.net/2012/07/12/smooth-voxel-terrain-part-2/), or separate shapes [blended into one surface](https://iquilezles.org/articles/smin/). Merging touching faces, which many voxel engines do, [mainly saves geometry](https://0fps.net/2012/06/30/meshing-in-a-minecraft-game/). It does not change the look by itself.

**Or draw the model small.** Dead Cells renders simple 3D models [very small and without smoothing](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-). David Holland adds one pixel edges [from depth and surface direction](https://www.davidhol.land/articles/3d-pixel-art-rendering/) and snaps the camera to the grid to stop pixels creeping.

**Keep dots on a short leash.** The common Bayer pattern leaves [lines you can clearly see](https://momentsingraphics.de/BlueNoise.html). Dots fixed to the screen [have no connection to the scene](https://dukope.com/devlogs/obra-dinn/tig-32/), so they swim when it moves. Lucas Pope wrote his post on fixing this three times, because he kept finding new things to try. Rune Johansen's method makes [dots stick to surfaces](https://raw.githubusercontent.com/runevision/Dither3D/main/README.md) and stay about the same size.

## How people make this kind of thing with Claude

### Pixel scenes and effects

| What | What it is | What I saw |
|---|---|---|
| [Pixel Plays](https://raw.githubusercontent.com/amirmushichge/pixel-plays/main/README.md) (free, MIT code) | Plain JavaScript that draws small 3D scenes as pixels. Four shade levels, shadows drift violet, lights drift yellow, dark edges in front and a warm rim on the upper left | The best match for our laptop. Solid, clearly 3D and no box wall. It does not say Claude made it |
| [pixelcore](https://raw.githubusercontent.com/xikhar/pixelcore/main/README.md) (free, MIT) | A skill for Claude Code. It computes the light, holds a fixed palette and looks after every change | A night train and a blacksmith that look like finished game art. Each took one to two hours. It is made for 2D scenes, not 3D objects |
| [Codixel](https://raw.githubusercontent.com/mankidev/codixel/main/README.md) (free, MIT) | A skill that starts from a reference picture. Its maker says Claude [cannot draw pixel art from scratch like a painter](https://raw.githubusercontent.com/mankidev/codixel/main/README.md) | Its better dragon is the reference picture turned into pixels, not a fresh drawing |
| [pixel-art-studio](https://raw.githubusercontent.com/Gamezxz/pixel-art-studio/main/SKILL.md) (free, MIT) | Claude places every pixel by script, then looks and fixes | A good checklist with weaker pictures |
| [Hugo Duprez's scene](https://www.spritefusion.com/blog/opus-5-5-for-pixel-art-scenes) | One detailed prompt to Opus 5.5, about ten minutes | The second reader rated it excellent. Its maker says it is not perfect |

For moving effects, Hugo Duprez asks for [5 to 10 rough drafts](https://www.spritefusion.com/blog/how-to-make-good-pixel-art-effects-with-claude), picks one and reworks it at length.

### 3D objects

| What | How it was made | What I saw |
|---|---|---|
| [Ty Ha's spaceship](https://bthasystem.io/en/blog/53) | Claude and three.js, all code, from three to five reference pictures and rounds of screenshots | A detailed, believable ship. The maker says very rounded characters are better from an image to 3D tool |
| [Chase Hannegan's jet engine](https://chaseai.io/blog/claude-3d-blender-threejs-workflow) | Claude Code writing Blender scripts, measured from reference pictures and judged by separate agents | Very detailed, seen only as a video thumbnail |
| [img2threejs](https://raw.githubusercontent.com/img2threejs/img2threejs/main/README.md) (free, Apache 2.0) | A skill that rebuilds one photo as three.js code | An excellent camera and lens. The page is sponsored and does not say which model made it |
| [Simon Willison's pelican](https://til.simonwillison.net/llms/blender-coding-agents-macos) | Blender scripts and plain requests to make it better. Made with GPT-6 Astra, not Claude | The most charming object I found, close to the feel of a card illustration |
| [3dmodel skill](https://raw.githubusercontent.com/fletcherholt/3dmodel-skill/main/SKILL.md) (no licence found) | Render, look, fix the single worst fault, repeat | Useful rules, no pictures |

One counter example matters. MineBench asks models to place voxel blocks blind, in one go. Opus 4.6 used 50,740 blocks and produced a dark slab. More blocks did not help.

[The voxel turtle island](https://www.tripo3d.ai/3d-prompts/voxel-sky-turtle-threejs-scene) shows the same model going from our exact problem to something good. Only I saw those pictures: the page refused both checkers.

### What they have in common

- A reference picture in most of the 3D work and in Codixel.
- Claude looks at its own render, fixes it and repeats.
- One light direction, clusters over lone pixels, hues that shift from dark to light. Several separate skills say each of these.
- Little or no dithering on the main object. Pixel Plays says [characters stay sharp, with no dither](https://raw.githubusercontent.com/amirmushichge/pixel-plays/main/README.md). My Drawn version breaks this.

What I did not find: anyone showing a good laptop made with Claude, or a portfolio site made with Claude whose pixel look I could open. Most pictures are the maker's best shot, and Reddit was blocked.

## Good examples, and what each does that ours does not

| Example | Seen or read | What it does |
|---|---|---|
| [Return of the Obra Dinn](https://dukope.com/devlogs/obra-dinn/tig-32/) | Seen, still | Two colours and clean outlines, with dots carrying the shading and the sky |
| [Paper's dithering shader](https://shaders.paper.design/dithering) | Seen running | Dots alone shade the ball, from dense to sparse |
| [Codixel's sphere and dragon](https://raw.githubusercontent.com/mankidev/codixel/main/README.md) | Seen, stills | Flat bands of tone with a narrow strip of dots between them |
| [The turtle island](https://www.tripo3d.ai/3d-prompts/voxel-sky-turtle-threejs-scene) | Seen by me only, stills | Blocks are small against the form, with shade in the joins |
| [Dead Cells](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-) | Read | A 3D model drawn at sprite size |

This part is weaker than you asked for. Codrops shows a human check to automated browsers, so I read its articles but could not see its demos. I found no portfolio site I could open and confirm as a strong pixel example.

## The test: F's screen and corner, drawn four ways

Each version uses the same card, pose, camera and hover. They are not a like for like swap: F also has coloured keys and a second broken corner at the lower left, and my three have neither. All 32 pictures are in `shots/`: card size and enlarged, at rest and hovered, dark and light.

| Version | How it is made | Borders seen | Verdict |
|---|---|---|---|
| F now | A wall of separate blocks | 100% | Boxes everywhere |
| Carved | One voxel body with only its outer faces drawn. The corner breaks into joined clusters | 3% | No grid. The light bands and edges have coarse stair steps, and the corner reads as chunky shards |
| Drawn | A smooth model drawn as a small picture in five tones per colour | 4% | The best of mine at card size, and it reads as one drawing when closed. At rest the corner is a noisy checkerboard that eats into the mark. Edges are jagged, and the dots follow the laptop's position but not its turn |
| Melted | Blocks larger than F's, blurred into one soft skin | 2% | No boxes, but it looks like a soft toy. The corner is lumpy and faint squares still show near it |

The share is counted in each version's own unit: a block for F, Carved and Melted (64 borders for Melted, so that figure is rough), and a drawn pixel for Drawn.

## Checklist

This is my own summary, and pixelcore already covers most of it. I would use that skill before writing one of ours. If you want a short list anyway:

1. Find one real reference and write down its smallest unit, number of colours and where its dots sit.
2. Fill the shape with one colour. If you cannot name the object, fix the shape first.
3. Pick one light direction and three to five tones per colour. Turn the hue as they lighten.
4. Choose the unit from the form: at least 100 units across the main object, or few enough that every one is placed on purpose.
5. Never give a block its own gap or rounded edge, and never a random tint or height. Colour comes from where it sits on the form.
6. Shade touching blocks as one body, darker in the inner corners.
7. Keep dots off the main object, or in a narrow strip where two tones meet. Tie them to the object, including its turn.
8. Use one pixel size, in whole screen pixels.
9. When something breaks apart, break it into clusters that move together, small ones furthest out.
10. Render it at real size and enlarged, at rest, halfway and at the end, on every ground it sits on. Squint. If you notice units before the object, it has failed.
11. Do at least three rounds of look, criticise and fix before anyone sees it.

The figure in step 4 is my judgment from these tests, not a sourced rule.

## The Blender test

Claude wrote one Python script (`blender/laptop.py`) that models, lights and renders the laptop with no Blender window open. The body is smooth rounded solids. Pixels appear only in the mark and in the broken corner, as joined clusters. It took two passes.

It beats every version above: real soft light, solid parts and no box wall. Some loose pieces still look flat, and there was no reference picture behind it. The hover is eleven pictures, about 300 KB together, so visitors could not drag the laptop round. `laptop.blend` opens in Blender for hand edits. `laptop.glb` exists, but the colour fades will not carry over to it without extra work.

Blender is free, open source software. The cost is Claude usage. The jet engine maker reports about 20 percent of a Max 20 week for a far more complex model.

## Modifying the site's own laptop

Chadwick asked why we would not just modify the laptop we already have. That works, and it is the better route.

`blender/modify.py` opens `site/assets/work/laptop.glb`, cuts the top right corner of the lid into eight joined pixel clusters and saves a new file in about two seconds. `blender/laptop-screen-pixel.webp` is the current screen picture with the mark in pixels. `blender/site-test.cjs` loads both in the real home page, swapped in on the way to the browser, so nothing in `site/` changes. Pictures: `blender/site-card-rest.png` and `site-card-hover.png`.

The laptop stays live 3D with the same pose, size and hover, and it closes into the normal laptop when hovered. The card's code needs a few extra lines to move the loose pieces. The file grows from 7.3 MB to 8.9 MB. It is not committed, because the script makes it again.

Still rough: one faint hairline on the screen at rest, and the dark case disappears against the dark card. The model came from Sketchfab and I found no licence noted in the repository, so that should be checked before going live.

## Recommendation

Modify the laptop on the site. The laptop built from nothing in Blender is the fallback if a softer, more colourful object is wanted.

For the CHDWCK type and other flat pixel work, try the pixelcore skill. It should be inspected before anyone installs it. The skill has not been installed.

What would change this: if the look should be crisp pixels all over. Then rebuild it on the Pixel Plays rules.

## Checked and not proven

- Two independent agents read the first 28 claims against their pages. Most held. The overstated ones are corrected here. The newer findings were gathered by two other agents. I opened the main pages and looked at the main pictures, but no third reader has checked them.
- `test/claims.mjs` confirms each quote is on its page. It treats dashes as spaces, so "5 to 10" stands for a range written with a dash.
- I judged the hover from still frames. Motion and speed on a real phone or laptop are untested.
- I read the CHDWCK effect in code and did not rebuild it.

## Sources

`claims.json` lists each checked claim with its quote, author and link.
