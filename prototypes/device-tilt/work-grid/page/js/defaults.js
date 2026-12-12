// Starting values for the 3D devices in the work grid (his second Send back of 11 Dec), shared by the preview
// (devices-grid.js) and the tuner (tuner.js). KEY is where the tuner saves. MODEL_CASE is each model's own case colour,
// which the case colour is measured against. Screen pictures he uploads are kept apart (IndexedDB, SCREENS).
globalThis.WG3D = {
  KEY: 'wg3d-tuner-v2',
  SCREENS: 'wg3d-screens',
  MODEL_CASE: { laptop: '#3e3b3f', phone: '#cdcdcd' },
  DEFAULTS: {
    // hover: the mode and what happens on leaving are shared; each device has its own zoom, turn and speeds (his ask, 12 Dec)
    hoverMode: 'pose', leave: 'back',
    lapSide: 9.4, lapUpdown: 15, lapFollow: 0.219, lapLift: 1.135, lapBack: 0.056,
    phoneSide: 9.4, phoneUpdown: 15, phoneFollow: 0.219, phoneLift: 1.135, phoneBack: 0.056,
    lapTurn: -25, lapTip: -2.5, lapLean: 4.6, lapOpen: 103.2, phoneTurn: -28.2, phoneTip: -17, phoneLean: -10.6,
    size: 1.1, lapSize: 1.07, phoneSize: 0.86, square: 'off', theme: 'dark',
    camHeight: 17.7, shine: 0.32, light: 0.9, screen: 1,
    sqSize: 1.16, sqY: 23, sit: 16, lapY: 27, phoneY: 21,
    lapCase: '#39363a', phoneCase: '#5d4fc4',
  },
};
