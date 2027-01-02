# Build

1. Manim Community 0.22.1 in its own venv (apt: libpango1.0-dev, libcairo2-dev, pkg-config).
2. `SATOSHI_DIR=assets/fonts FPS=60 manim render -t --format=mov lean.py Lean`
3. Lay the .mov over black and encode it with BT.709 tags to `assets/greys-manim.mp4`. Untagged video shifts the greens.
4. Copy gsap 3.14.2 `gsap.min.js` to `assets/`, then `npx hyperframes check` and `npx hyperframes render --fps 60`.
