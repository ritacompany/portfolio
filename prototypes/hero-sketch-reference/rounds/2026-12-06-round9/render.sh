# Renders each version to <v>.png and writes stats-<v>.json. Usage: sh render.sh a b c
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
UD="${TMPDIR:-/tmp}/hero-chrome"
for v in "$@"; do
 "$CH" --headless=new --allow-file-access-from-files --use-angle=metal --enable-unsafe-swiftshader --ignore-gpu-blocklist --user-data-dir="$UD" --window-size=1200,1600 --hide-scrollbars --virtual-time-budget=20000 --screenshot="$PWD/$v.png" "file://$PWD/index.html?v=$v" >/dev/null 2>&1
 "$CH" --headless=new --allow-file-access-from-files --use-angle=metal --enable-unsafe-swiftshader --ignore-gpu-blocklist --user-data-dir="$UD" --window-size=1200,1600 --virtual-time-budget=20000 --dump-dom "file://$PWD/index.html?v=$v" 2>/dev/null | node -e 'let s=require("fs").readFileSync(0,"utf8");const t=s.match(/<title>([^<]*)/);if(t&&/ERR/.test(t[1])){console.error(t[1]);process.exit(1)}const m=s.match(/<pre id="stats"[^>]*>([\s\S]*?)<\/pre>/);if(!m){console.error("no stats for '"$v"'");process.exit(1)}process.stdout.write(m[1].replace(/&quot;/g,"\""))' > stats-$v.json && echo "$v ok"
done
