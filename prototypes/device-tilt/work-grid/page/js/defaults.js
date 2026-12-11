// Starting values for the 3D devices in the work grid (his Send back of 11 Dec), shared by the preview
// (devices-grid.js) and the tuner (tuner.js). KEY is where the tuner saves. The case colours start as each model's
// own colour, so nothing changes until he picks one. Screen pictures he uploads are kept apart (IndexedDB, SCREENS).
globalThis.WG3D = {
  KEY: 'wg3d-tuner-v2',
  SCREENS: 'wg3d-screens',
  DEFAULTS: {
    hoverMode: 'pose', side: 19.6, updown: 10, follow: 0.23, lift: 1.135, leave: 'back', back: 0.057,
    lapTurn: -32.7, lapTip: 14.7, lapLean: 1.6, lapOpen: 90, phoneTurn: -2, phoneTip: -4.9, phoneLean: 8,
    size: 1.1, lapSize: 1.15, phoneSize: 0.91, square: 'off', theme: 'dark',
    camHeight: 15.5, shine: 0.25, light: 1.04, screen: 1,
    sqSize: 1.16, sqY: 23, sit: 16, lapY: 0, phoneY: 0,
    lapCase: '#3e3b3f', phoneCase: '#cdcdcd',
  },
};
