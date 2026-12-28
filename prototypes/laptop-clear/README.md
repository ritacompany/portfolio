# The laptop in clear acrylic

Chadwick sent a photo of a see-through computer on 28 December and asked for that look on the laptop. Nothing under `site/` is changed.

- `clear.py`: models and renders it in Blender. Width, depth, keys and screen come from their designer settings (`settings.json`, saved that day). `python clear.py <laptop-designer folder> settings.json out.png studio|dark [samples] [size] [blend]`, after `pip install bpy`. It needs the `prototypes/laptop-designer` folder from branch `claude/laptop-designer`.
- `check.py`: proves the screen in each picture is the card's own picture.
- `pictures/`: the two renders. `clear-dark.png` has a see-through background, for the card.

The clear parts pick up only a little of the screen's green (`SPILL` in `clear.py`). At full strength it hides the insides.

Next step if they want more realism: use the Blender picture as the base for an AI finishing pass, then lay the real screen back on top so it never changes. The saved material prompts are in their private Swipe repo and must not be copied here.

**Proportions, their note of 28 December:** the first version looked "childish" and "kiddy". It was 6 times as wide as it was thick, with fat edges and tall keys. Their real laptop is about 21 times and their saved design 12. The soft, clay and retro styles have the same fault, because they were sized from the toy-like laptops in the reference pictures. What to hold from now on: take thickness, corners, edges and keys from the designer settings, keep edges narrow, keep parts small and in rows, and let the material do the work.
