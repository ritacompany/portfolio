#!/usr/bin/env bash
# bash onefile.sh SHORT_BUILD OUT ESBUILD   packs the editor's 260 script files into one, so the link takes 70 files instead of 350
set -euo pipefail; IN=$1 OUT=$2 ES=$3; rm -rf "$OUT"; mkdir -p "$OUT/assets"; cp -r "$IN/swipe" "$IN/favicon.ico" "$IN/open-fig.txt" "$OUT/"; find "$IN/assets" -maxdepth 1 -type f ! -name '*.js' -exec cp {} "$OUT/assets/" \;
M=$(grep -oE 'type="module"[^>]*src="\./assets/[0-9]+\.js"' "$IN/index.html" | grep -oE '[0-9]+\.js'); P=$(grep -oE '<script src="\./assets/[0-9]+\.js"' "$IN/index.html" | grep -oE '[0-9]+\.js'); FLAGS=(--bundle --minify --format=esm --target=esnext --external:mdn-data --external:mdn-data/* --external:node:* --log-level=error)
for m in $M; do echo "import \"./$m\";"; done > "$IN/assets/entry.mjs"; "$ES" "$IN/assets/entry.mjs" "${FLAGS[@]}" --outfile="$OUT/assets/all.js"; rm "$IN/assets/entry.mjs"; for p in $P; do cp "$IN/assets/$p" "$OUT/assets/"; done
# scripts the page opens by address (its workers) keep their own file, packed the same way
pack_lists() { perl -0pi -e 's#\.f\|\|\((\w+)\.f=\[(.*?)\]\)#my($a,$l)=($1,$2); $l=~s{"\./[0-9]+\.js"}{"./all.js"}g; ".f||($a.f=[$l])"#ges' "$1"; }
pack_lists "$OUT/assets/all.js"
todo=$(grep -ohE 'new URL\("[0-9]+\.js"' "$OUT/assets/all.js" | grep -oE '[0-9]+\.js' | sort -u)
while [ -n "$todo" ]; do for w in $todo; do "$ES" "$IN/assets/$w" "${FLAGS[@]}" --outfile="$OUT/assets/$w"; pack_lists "$OUT/assets/$w"; echo "worker $w"; done; todo=$(for w in $(grep -ohE 'new URL\("[0-9]+\.js"' "$OUT"/assets/*.js | grep -oE '[0-9]+\.js' | sort -u); do [ -f "$OUT/assets/$w" ] || echo "$w"; done); done
first=1; cp "$IN/index.html" "$OUT/index.html"; for m in $M; do if [ $first = 1 ]; then sed -i "s#\./assets/$m#./assets/all.js#" "$OUT/index.html"; first=0; else sed -i -E "s#<script type=\"module\"[^>]*\./assets/$m\"[^>]*></script>##" "$OUT/index.html"; fi; done
ls -laS "$OUT/assets" | head -9; find "$OUT" -type f | wc -l
