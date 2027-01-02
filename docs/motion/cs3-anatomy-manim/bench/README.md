# Build

1. Clone github.com/wheresryan22/anatomy at 1482e84 outside this repo. Its code (MIT) is not kept here.
2. Copy `../greys/assets/fonts/satoshi-500.woff2` to `assets/fonts/` and gsap 3.14.2 `gsap.min.js` to `assets/`.
3. `ANATOMY=/path/to/anatomy node build.mjs` writes `index.html`.
4. `npx hyperframes check`, then `npx hyperframes render --fps 60`.
