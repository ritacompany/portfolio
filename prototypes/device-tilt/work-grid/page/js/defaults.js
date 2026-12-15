// Starting values for the 3D devices in the work grid: his final Send back of 14 Dec ("This is final, so you can like
// lock these in"), shared by the preview (devices-grid.js) and the tuner (tuner.js). KEY is where the tuner saves; it
// moved to v3 with these values, so every browser starts from them rather than an older saved copy. MODEL_CASE is each
// model's own case colour, which the case colour is measured against. Screen pictures he uploads are kept apart
// (IndexedDB, SCREENS).
globalThis.WG3D = {
  KEY: 'wg3d-tuner-v5',
  SCREENS: 'wg3d-screens',
  MODEL_CASE: { laptop: '#3e3b3f', phone: '#cdcdcd' },
  DEFAULTS: {
    theme: 'dark', hoverMode: 'pose', leave: 'back', square: 'off', screen: 1,
    // Laptop
    lapSize: 1.14, lapY: 12, lapOpen: 103.2, lapTurn: -25, lapTip: -2.5, lapLean: 4.6, lapCase: '#39363a',
    lapLift: 1.135, lapGrow: 14, lapSide: 9.4, lapUpdown: 15, lapRise: 0, lapShift: 0, lapHoverTip: 0, lapHoverLean: 0, lapHoverLid: 0,
    // Phone (his 15 Dec Send back: size 0.85, height 21, zoom 1.194, rise -10)
    phoneSize: 0.85, phoneY: 21, phoneTurn: 0, phoneTip: -21.7, phoneLean: 0.4, phoneCase: '#5d4fc4',
    phoneLift: 1.194, phoneGrow: 0, phoneSide: 0, phoneUpdown: 13.1, phoneRise: -10, phoneShift: 0, phoneHoverTip: -14.4, phoneHoverLean: 0,
    // Shared
    size: 1.1, sqSize: 1.16, sqY: 23, sit: 16, fade: 668, camHeight: 17.7, shine: 0.33, light: 0.9,
    // Layout, in frame px at 1440. Heading gap 4 and arrow 12 are his 14 Dec Figma frame: the 8 and 14 in the Send back
    // were the tuner's older starting values kept in his browser's saved copy, not values he set.
    cardH: 507, padX: 40, padY: 40, kindGap: 4, arrow: 12, tagGap: 9, tagsUp: 0, sqRound: 0,
    // space above and below are the frame's (111.5 and 136.5): his call 14 Dec, the layout is exactly the frame
    titleY: 28, titleX: 40, secTop: 111.5, secBottom: 136.5, rule: 1,
  },
};
