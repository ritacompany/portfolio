// Work section on the home page (css/work-grid.css). Two jobs:
//   Hover    a mouse or pen over a card turns it (.is-hover), at every width, as in his prototype; touch never does,
//            so a tap just follows the link.
//   Devices  the 3D laptop (Framework) and phone (Haven) are drawn by js/work-devices.js with three.js. Nothing of it
//            loads until the section is within about a screen of view, and nothing at all without WebGL 2: the light
//            squares stay where the devices would stand.
// The hover listener is added before the devices', so a device reads the card's colour transition once it exists.
const section = document.querySelector('.wg');
if (section) {
  for (const card of section.querySelectorAll('.wg-card')) {
    card.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') card.classList.add('is-hover'); });
    card.addEventListener('pointerleave', () => card.classList.remove('is-hover'));
  }

  const webgl2 = () => {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return false;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return true;
    } catch { return false; }
  };
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    if (webgl2()) import('./work-devices.js').then((m) => m.start(section)).catch(() => {});
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    }, { rootMargin: '100% 0px' });
    io.observe(section);
  } else start();
}
