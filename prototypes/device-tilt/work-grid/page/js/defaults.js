// Starting values for the 3D devices in the work grid (his last settings on the Device tilt test page, 10 Dec),
// shared by the preview (devices-grid.js) and the tuner (tuner.js). KEY is where the tuner saves.
globalThis.WG3D = {
  KEY: 'wg3d-tuner-v2',
  DEFAULTS: {
    side: 21, updown: 10, follow: 0.1, lift: 1.04, leave: 'back', back: 0.02,
    lapTurn: 28, lapTip: 40, lapLean: -6, lapOpen: 110, phoneTurn: -2, phoneTip: -5, phoneLean: 8,
    size: 1, lapSize: 1, phoneSize: 1, square: 'off', theme: 'dark',
    camHeight: 10, shine: 0.2, light: 0.8, screen: 1,
    sqSize: 1, sqY: 0, sit: 0,
  },
};
