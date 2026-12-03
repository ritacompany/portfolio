CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for v in "$@"; do
 "$CH" --headless=new --allow-file-access-from-files --use-angle=metal --enable-unsafe-swiftshader --ignore-gpu-blocklist --user-data-dir="$PWD/../chrome-cartoon" --window-size=1200,1600 --hide-scrollbars --virtual-time-budget=20000 --enable-logging=stderr --v=0 --screenshot="$PWD/$v.png" "file://$PWD/index.html?v=$v" 2>log-$v.txt >/dev/null
 grep -i "CONSOLE\|uncaught" log-$v.txt | head -5
done
