#!/bin/sh
# Downloads the free textures render.py uses into the folder given. All CC0: ambientcg.com and polyhaven.com
set -e; mkdir -p "$1"; cd "$1"
for a in Metal009 Leather033A Terrazzo018 Onyx013; do curl -sL -o $a.zip "https://ambientcg.com/get?file=${a}_1K-JPG.zip"; mkdir -p $a; unzip -qoj $a.zip -d $a; rm $a.zip; done
mkdir -p wool; for m in diff:Color rough:Roughness disp:Displacement; do curl -sL -o wool/x_${m#*:}.jpg "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wool_boucle/wool_boucle_${m%%:*}_1k.jpg"; done
