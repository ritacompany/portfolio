// Each see-through material as numbers a live 3D object can use. `glass` dresses the case; `parts` is what happens to the insides.
// clear: how much light gets through, frost: how blurred, deep: centimetres of material before the colour is full, edge: light caught in thin edges.
export const MATERIALS = [
  { id: 'glass', name: 'Clear glass', note: 'You see straight through to the circuits. Colour only on a few tiny parts.', tint: '#ffffff', fixed: true, clear: 1, frost: .02, deep: 60, edge: .2, inner: 0, ior: 1.5, accents: ['#F53251', '#C5D727'] },
  { id: 'circuits', thick: 0.6, name: 'Green acrylic', note: 'Dense green with the electronics glowing inside it.', tint: '#00A651', clear: .95, frost: .11, deep: 1.7, edge: .3, inner: .16, ior: 1.49, parts: 'glow' },
  { id: 'frosted', thick: .6, name: 'Frosted glass', note: 'Thick and cloudy, lit softly from inside. The parts are only shadows.', tint: '#00B85A', clear: .9, frost: .3, deep: 1.9, edge: .7, inner: .2, ior: 1.5 },
  { id: 'plastic', thick: 0.15, name: 'Bright clear plastic', note: 'Like an old see-through game console, with glowing edges.', tint: '#99FF00', clear: .98, frost: .07, deep: 2.6, edge: .5, inner: .05, ior: 1.46 },
  { id: 'jelly', thick: 0.7, name: 'Jelly', note: 'Wet and glossy, with tiny bubbles caught inside.', tint: '#D61B32', clear: .97, frost: .1, deep: 1.7, edge: .22, inner: .06, ior: 1.38, bubbles: true },
  { id: 'chrome', thick: 0.2, name: 'Chrome and clear plastic', note: 'A mirror chrome band holds a clear coloured body.', tint: '#5BE316', clear: .98, frost: .04, deep: 2.4, edge: .4, inner: .04, ior: 1.49, band: '#e6e8ee' },
  { id: 'metallic', thick: 0.3, name: 'Metallic glass', note: 'Dark tinted glass that is nearly a mirror, with bright edges.', tint: '#2b2f3a', clear: .97, frost: .06, deep: 2.6, edge: .25, inner: 0, ior: 1.9, metal: '#a9b2c8', band: '#5b606c' },
];
