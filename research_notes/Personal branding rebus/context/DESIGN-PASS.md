# UX pass of 2026-12-17: diagnosis and solution

## Situation
The gallery is a review tool: Chadwick browses 163 pins, decides which looks to keep and hands the picks to later Claude sessions that generate the rebus objects. The previous version grew by adding sections, so the structure no longer matched that task.

## Problems (from the user's feedback, checked against the page)
1. Detail page: two cluster chips above the title looked like tabs with no label. The prompt model switcher was also an unlabeled row of tabs.
2. "Rebus reads as" and "Keywords" were separate sections with no explanation of how they differ.
3. Facts were a single top-down list of up to 12 rows.
4. No hierarchy between image, analysis and actions; the Keep/Maybe/Reject control sat between text sections like another fact.
5. No way to leave a comment; "Maybe" did not say "I am unsure".
6. Clusters: grouped by abstract layers (Materials, Characters & things, Graphic systems); text and prompts in a 300px left column; images in a strip of 10 tiny squares that cut off at 10.
7. Directions: a separate top-level page whose relation to Clusters was never explained; copy was compressed jargon ("chrome toys for pictures, keycaps for words, one cobalt light for both").
8. Playbook: long AI-facing instructions given the same navigation weight as the gallery.

## Skill ideas used
- impeccable (product register, shared laws): hierarchy from scale and weight, no new color, cards only where they are the real affordance (the review panel), no nested cards, no em dashes in copy.
- information-architecture: scent and labeling in user vocabulary ("Cluster", "Also fits", "Look keywords"), shallow structure, utility content out of primary nav.
- navigation-patterns: global nav cut to the two task destinations (Gallery, Clusters); Combinations is local navigation (segmented control) inside Clusters because it is a parallel view of the same content; Playbook moved to utility navigation in the footer.
- critique-information-density: content priority (analysis, then the decision, then supporting data), progressive disclosure (full model prompts in a disclosure; the short prompt stays visible), scanning pattern (definition grid with left-aligned labels).
- layout-grid / responsive-design: auto-fill definition grid (4 columns at 1440, 2 at 390), cluster image grid with a per-row control (5 default, 3 on phones), everything wraps left to right.
- visual-hierarchy / spacing-system: section titles at 16px semibold, hints at 12.5px muted, hairline dividers between sections and between fact rows.
- heuristic-evaluation: recognition over recall (one-line hints under each word list), visibility of system status (comment save state, where it is stored).

## Solution
- Detail: image left (sticky); right column in order: cluster line, title, analysis, Your review card (Keep, Uncertain, Reject plus a comment), Words (Rebus words and Look keywords side by side with one-line hints), Details (definition grid with palette), Prompt for this style (tabs labeled "Model"), Similar pins. Pinterest link moved to the top bar. The object-ready sentence became a "Use in the rebus" fact.
- Review: "Maybe" now shows as "Uncertain" (stored value stays "maybe" so existing marks keep working). Comments save to the artifact db collection "notes" (doc id = pin key, fields text and at) with a localStorage fallback (pbx-notes). Gallery facet "Your review" filters Keep, Uncertain, Reject, Unmarked and Has comment; tiles show Note and mark badges; "Copy review list" includes comments.
- Clusters regrouped by rebus use: Finishes, Objects, Light and backdrops, Page and graphics, Mood only. Each cluster: header with counts, description, common keywords, a 5-per-row grid of every main pin, then every "also fits" pin, then prompts below (short prompt visible, full model prompts in a disclosure). Jump chips, a jump menu and a per-row slider.
- Directions became Clusters > Combinations, with a plain explanation of the difference and rewritten copy. #directions redirects to #combos.
- Playbook: removed from the main nav, linked in the footer; #playbook still renders all sections.

## Follow-up of 2026-12-18
Feedback: non-objects are useless as style references, and the look clusters did not describe object styles. Fix: only standalone objects are shown (80 of 163), and each is assigned one of 11 object styles defined by a reproducible recipe (material, form, surface, light, background, color, avoid) so a style can be carried to new objects. Assignments were made by looking at every image, not by the old cluster field. Five pins the old analysis marked as not object-ready were added because they are single objects (spiked worm, halftone rabbit, flocked pony, glitter ghost, frosted glass tile).
