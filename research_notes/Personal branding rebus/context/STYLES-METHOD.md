# How the styles are built

1. Only standalone objects count (80 of 163 pins). Each was tagged by looking at the image, on 8 dimensions: form, finish, color, light, character, mood, twist (the conceptual move, such as material swap or cute made dangerous) and lineage (the culture it comes from).
2. Similarity between two objects = weighted overlap (Jaccard) of their tags per dimension. Weights: twist 2, lineage 2, mood 1.5, form 1.5, character 1, finish 1, color 0.6, light 0.5. Two objects that both have no character count as half a match.
3. Average-linkage clustering. 10 clusters chosen: silhouette keeps rising slowly after 10 only by splitting off groups of two.
4. For each cluster the signature is every characteristic shared by at least half its members. The taste reading and lineage are interpretation, backed by the sources listed per style.
5. Each object stores its fit to its own style and its closest other style; objects nearly as close to a second style are listed as borderline.

Files: context/taste/tags.py.txt (all tags), cluster.py.txt, build.py.txt. Rename to .py to run; they expect ../site/data.json.

## Round 5 (current)
Styles use rendering only: render treatment, finish, color, light, mood (cluster2.py, weights finish 2.6, rendering 1.2, mood 1.0, color 0.9, light 0.8). Object type and accents are separate layers and never enter the style similarity. Clustered into 9; the two small pink groups merged; a group held together only by matte black and spikes was dissolved into the closest styles. Soft vintage collectibles is small (4 pins, all animal figurines) and needs more references.
