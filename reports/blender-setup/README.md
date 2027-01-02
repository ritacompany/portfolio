# Our own Blender setup: plan for later

28 December 2026. Nothing here is set up yet. It does not affect the laptop board.

## What Simon Willison did

[He installed Blender on his Mac](https://til.simonwillison.net/llms/blender-coding-agents-macos), told a coding agent to use it by script, asked for it to be better twice, then had the agent save what it learned as a skill. The three rounds took about three, four and six minutes.

We already have most of that. In this session Claude installed Blender from Python's package store and modelled six laptops by script. What we lack is the skill, so each new session has to work it out again.

## The setup

1. **Claude and Blender do the modelling.** Free apart from Claude usage. It works in the cloud now. Installing Blender on the Mac adds one thing: you can open the models and look round them.
2. **FLORA makes the raw material.** Reference pictures to model from, or a rough 3D object when the shape is organic (a character, a plant, a figure). Its [3D node](https://docs.flora.ai/nodes/3d-node) turns one picture, or two to four views, into a GLB file in about five minutes. It has a download preset for Blender.
3. **One skill holds it together.** How to run Blender, the card's camera and light, the render checks and the lessons from the laptops. Written from the picked laptop, once it is finished.

For hard shapes like a laptop, scripted Blender stays the main route. My expectation, untested, is that a generated model would give softer edges and messier parts that are harder to change.

## FLORA or Gemini

**FLORA.** It already connects to Claude, so one chat can make the picture, make the rough model and finish it in Blender. [FLORA lists](https://flora.ai/pricing) Starter at $18 a month, with that $18 as usage to spend on images, video or 3D. I did not find a price for one 3D model without opening FLORA, so that needs a quote first.

**Gemini.** The subscription is a weaker fit. Google's own page says [Gemini CLI was replaced by Antigravity CLI](https://geminicli.com/docs/resources/quota-and-pricing/) for personal subscribers on 18 June 2026. That is Google's own coding agent. It could probably run Blender by itself, but it would work beside Claude, not inside it. I found no official way to use the subscription from Claude. Connecting Gemini to Claude would normally mean a separate, pay as you go API key.

## Order of work

1. Finish the picked laptop.
2. Write the skill from it, after checking what already exists. The [official Blender connector](https://claude.com/resources/tutorials/using-the-blender-connector-in-claude) and the 3dmodel skill are the first two to look at.
3. Run one FLORA test: the same reference picture made into a 3D model, beside our scripted one. It needs a dollar quote and a yes first.
4. Install Blender on the Mac if opening the models by hand turns out to be useful.

## What would change this

If the FLORA test beats the scripted laptop on hard edges, generated models become the starting point. If FLORA is dropped, Claude and Blender still work without it.
