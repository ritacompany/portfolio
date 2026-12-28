// Concept animator: the parameter model and the animation types.
//
// HOW TO EXTEND
// Add a control: push one entry to CA.FIELDS. The panel draws it, autosave stores it, the send back lists it.
//   { k: 'key', g: 'group id', label: 'Plain label', t: 'num' | 'seg' | 'select' | 'color' | 'text' | 'switch' | 'ease',
//     min, max, step, unit, def, opts: [[value, 'Label'], ...], only: ['flow'], when: (p) => p.other === 'x', hint: 'what it does' }
//   only limits it to some types; when(p, concept) hides it while it would do nothing (an arrowhead size with no
//   arrowheads); optsFor gives a type its own options.
//   Then read p.key in a layout (CA.TYPES) or in toData() below.
// Add an animation type: add an entry to CA.TYPES with name, blurb, defaults (overrides of FIELDS defs),
//   nodeFields (which per node fields show) and layout(concept, p, measure) returning a scene:
//   { w, h, nodes: [{ x, y, w, h, step, label, sub, icon, badge, dark, bars: [widths], lx, ly }],
//     links: [{ d, step, len, head?, after?: [linkIndex, fraction], name? }] }
//   It shows up in the add menu by itself.
// Measured defaults from the motion and organization studies slot in as def values here and as presets in
//   CA.PRESETS; nothing else needs to change.
(function (g) {
  'use strict';

  const GROUPS = [
    { id: 'layout', tab: 'design', title: 'Layout' },
    { id: 'nodes', tab: 'design', title: 'Nodes' },
    { id: 'links', tab: 'design', title: 'Connectors' },
    { id: 'labels', tab: 'design', title: 'Labels' },
    { id: 'colours', tab: 'design', title: 'Colours' },
    { id: 'phone', tab: 'design', title: 'On a phone' },
    { id: 'timing', tab: 'motion', title: 'Nodes arriving' },
    { id: 'drawing', tab: 'motion', title: 'Lines drawing' },
    { id: 'order', tab: 'motion', title: 'Order and trigger' },
    { id: 'steps', tab: 'motion', title: 'Step bar' },
  ];

  // Mondai colour roles by name, read from mondai/kit/COLOUR-ROLES.md (generated from the Figma library, 13 Nov 2026).
  // Retiring roles are left out. [role, hex, primitive]
  const MONDAI_ROLES = [
    ["Text/Display", "#eefae8", "Neutral/100"],
    ["Text/Title", "#d9dfd1", "Neutral/150"],
    ["Text/Body", "#c9cfc6", "Neutral/200"],
    ["Text/Secondary", "#a4aea3", "Neutral/250"],
    ["Text/Muted", "#767c74", "Neutral/350"],
    ["Text/Accent", "#39f145", "Green/400"],
    ["Text/Success", "#09c916", "Green/500"],
    ["Text/Alert", "#e7480d", "Orange/400"],
    ["Text/Error", "#ff6884", "Red/300"],
    ["Text/Meta", "#90968e", "Neutral/300"],
    ["Text/Disabled", "#434942", "Neutral/450"],
    ["Text/On accent", "#080908", "Neutral/1000"],
    ["Icon/Display", "#d9dfd1", "Neutral/150"],
    ["Icon/Title", "#c9cfc6", "Neutral/200"],
    ["Icon/Body", "#a4aea3", "Neutral/250"],
    ["Icon/Secondary", "#90968e", "Neutral/300"],
    ["Icon/Muted", "#5c675d", "Neutral/400"],
    ["Icon/Disabled", "#333633", "Neutral/500"],
    ["Icon/Accent", "#27e434", "Green/450"],
    ["Icon/On accent", "#080908", "Neutral/1000"],
    ["Surface/Page", "#080908", "Neutral/1000"],
    ["Surface/Raised", "#0a0b0a", "Neutral/950"],
    ["Surface/Scrim", "#080908", "Overlay/Scrim"],
    ["Surface/Success", "#031905", "Green/950"],
    ["Surface/Alert", "#110500", "Orange/1000"],
    ["Surface/Hover", "#101110", "Neutral/850"],
    ["Surface/Error", "#240108", "Red/950"],
    ["Surface/Field", "#0b0c0a", "Neutral/900"],
    ["Surface/Selected", "#021504", "Green/975"],
    ["Surface/Badge", "#101110", "Neutral/850"],
    ["Surface/Pressed", "#181a18", "Neutral/700"],
    ["Surface/Control off", "#131513", "Neutral/750"],
    ["Surface/Tooltip", "#181a18", "Neutral/700"],
    ["Surface/Selected neutral", "#1a1c1a", "Neutral/650"],
    ["Border/Default", "#292d28", "Neutral/550"],
    ["Border/Subtle", "#222321", "Neutral/600"],
    ["Border/Strong", "#434942", "Neutral/450"],
    ["Border/Selected", "#39f145", "Green/400"],
    ["Border/Success", "#099a15", "Green/600"],
    ["Border/Alert", "#5c1d05", "Orange/700"],
    ["Border/Control", "#333633", "Neutral/500"],
    ["Border/Hover", "#5c675d", "Neutral/400"],
    ["Border/Focus", "#767c74", "Neutral/350"],
    ["Border/Error", "#ad2e45", "Red/600"],
    ["Border/Button", "#5c675d", "Neutral/400"],
    ["Border/Divider", "#222321", "Neutral/600"],
    ["Border/Divider subtle", "#181a18", "Neutral/700"],
    ["Action/Primary", "#39f145", "Green/400"],
    ["Action/Primary hover", "#5bff65", "Green/300"],
    ["Action/Primary pressed", "#09c916", "Green/500"],
    ["Action/Primary disabled", "#095e10", "Green/750"],
    ["Action/Destructive", "#110500", "Orange/1000"],
    ["Action/Destructive hover", "#1c0e08", "Orange/950"],
    ["Action/Toggle on", "#09c916", "Green/500"],
    ["Status/Error", "#ff3055", "Red/400"],
    ["Status/Alert", "#e7480d", "Orange/400"],
    ["Status/Alert trim", "#8b2b08", "Orange/600"],
    ["Status/Online", "#39f145", "Green/400"],
    ["Progress/Fill", "#39f145", "Green/400"],
    ["Progress/Track", "#222321", "Neutral/600"],
    ["Stepper/Done", "#09c916", "Green/500"],
    ["Categories/Article", "#d643fa", "Magenta/400"],
    ["Categories/Books", "#6588ff", "Blue/300"],
    ["Categories/Tools", "#ec6d3d", "Orange/300"],
    ["Categories/Videos", "#00c3b2", "Turquoise/500"],
    ["Categories/Article fill", "#2a002e", "Magenta/950"],
    ["Categories/Books fill", "#001453", "Blue/600"],
    ["Categories/Tools fill", "#471300", "Orange/850"],
    ["Categories/Videos fill", "#002a26", "Turquoise/900"],
    ["Categories/Article label", "#eba1fd", "Magenta/200"],
    ["Categories/Books label", "#a3b8ff", "Blue/100"],
    ["Categories/Tools label", "#f5b69e", "Orange/150"],
    ["Categories/Videos label", "#01deca", "Turquoise/400"],
    ["Brand/Surface", "#130b14", "Magenta/Mondai fill"],
    ["Brand/Border", "#7a0c95", "Magenta/700"],
    ["Brand/Text", "#f5d0fe", "Magenta/100"],
    ["Calendar/Action item", "#39f145", "Green/400"],
    ["Calendar/Action item inactive", "#099a15", "Green/600"],
    ["Calendar/Mondai event", "#d643fa", "Magenta/400"],
    ["Calendar/Mondai event inactive", "#a310c7", "Magenta/600"],
    ["Calendar/Grid line", "#181a18", "Neutral/700"],
    ["Calendar/Grid line quiet", "#131513", "Neutral/750"],
  ];
  const FONT_OPTS = [['Satoshi', 'Satoshi (portfolio)'], ['IBM Plex Mono', 'IBM Plex Mono'], ['Heebo', 'Heebo'], ['Instrument Sans', 'Instrument Sans (reference look)'], ['Aspekta', 'Aspekta'], ['inherit', 'The page font']];
  // Themes: a whole look at once. Mondai dark is the default (the system the case study is about); the reference
  // light look stays so the two can be compared. Each value names its Mondai role in the colour fields.
  const THEMES = {
    // the default (his pick, 19 Dec): Mondai's colours on the portfolio's own blacks (site/css/tokens.css: neutral 900
    // page, 850 panel, 800 raised), so the drawing melts into the case study page
    portfolio: { name: 'Page black', p: {} },
    // the alternative: Mondai's own green blacks for the ground, nodes and slot
    mondai: { name: 'Mondai green black', p: { ground: '#080908', groundRole: 'Surface/Page', card: '#0a0b0a', cardRole: 'Surface/Raised', slotColour: '#101110', slotColourRole: 'Surface/Hover' } },
    reference: { name: 'Reference light', p: {
      ground: '#faf8f4', card: '#ffffff', stroke: '#111111', ink: '#111111', strong: '#111111', muted: '#696969', skeleton: '#e2ded6',
      accent: '#111111', accent2: '#111111', flag: '#111111', dark: '#111111', darkInk: '#ffffff', darkSkeleton: '#646464', ghost: '#b9b4ab', slotColour: '#efebe4',
      labelFont: 'Instrument Sans', font: 'Instrument Sans', labelSize: 11.5, labelWeight: 500, labelTrack: 0.14, labelLH: 15, subSize: 11.5, subLH: 17,
      radiusCard: 2, frameR: 4, barR: 0,
    } },
  };
  const EASE_OPTS = [['settle', 'Settle (fast in, soft stop)'], ['draw', 'Draw (slow start and end)'], ['standard', 'Standard'], ['sine', 'Sine in and out'], ['out', 'Ease out'], ['linear', 'Linear'], ['custom', 'Custom curve']];

  const FIELDS = [
    // layout
    { k: 'nodeCount', g: 'layout', label: 'Number of nodes', t: 'num', min: 1, max: 24, step: 1, def: 8, derived: true, hint: 'Adds or removes nodes at the end' },
    { k: 'direction', g: 'layout', label: 'Direction', t: 'seg', opts: [['h', 'Across'], ['v', 'Down']], def: 'h', only: ['flow'] },
    { k: 'nodeW', g: 'layout', label: 'Node width', t: 'num', min: 40, max: 320, step: 1, unit: 'px', def: 124 },
    { k: 'gap', g: 'layout', label: 'Space between steps', t: 'num', min: 0, max: 240, step: 1, unit: 'px', def: 60, only: ['flow'] },
    { k: 'rowGap', g: 'layout', label: 'Space between branches', t: 'num', min: 0, max: 200, step: 1, unit: 'px', def: 52, only: ['flow'], when: (p, c) => branched(c) },
    { k: 'align', g: 'layout', label: 'Branches line up', t: 'seg', opts: [['center', 'Centre line'], ['start', 'Top']], def: 'center', only: ['flow'], when: (p, c) => branched(c) && p.direction === 'h' },
    { k: 'radius', g: 'layout', label: 'Ring size', t: 'num', min: 60, max: 420, step: 1, unit: 'px', def: 170, only: ['cycle', 'hub'] },
    { k: 'startAngle', g: 'layout', label: 'First node at', t: 'num', min: -180, max: 180, step: 1, unit: 'deg', def: -90, only: ['cycle', 'hub'], hint: 'Minus 90 is the top' },
    { k: 'clockwise', g: 'layout', label: 'Clockwise', t: 'switch', def: true, only: ['cycle', 'hub'] },
    { k: 'closeLoop', g: 'layout', label: 'Close the loop', t: 'switch', def: true, only: ['cycle'] },
    { k: 'hubOrder', g: 'layout', label: 'Spokes arrive', t: 'seg', opts: [['together', 'Together'], ['each', 'One by one']], def: 'each', only: ['hub'] },
    { k: 'padX', g: 'layout', label: 'Side margin', t: 'num', min: 0, max: 240, step: 1, unit: 'px', def: 90 },
    { k: 'padTop', g: 'layout', label: 'Top margin', t: 'num', min: 0, max: 200, step: 1, unit: 'px', def: 32 },
    { k: 'padBottom', g: 'layout', label: 'Bottom margin', t: 'num', min: 0, max: 200, step: 1, unit: 'px', def: 17 },
    { k: 'slot', g: 'layout', label: 'Sit on a slot (a tinted panel behind it)', t: 'switch', def: false },
    { k: 'slotPad', g: 'layout', label: 'Slot padding', t: 'num', min: 0, max: 96, step: 4, unit: 'px', def: 48, when: (p) => p.slot },
    { k: 'frameR', g: 'layout', label: 'Slot corners', t: 'num', min: 0, max: 40, step: 1, unit: 'px', def: 12, when: (p) => p.slot },

    // nodes
    { k: 'nodeH', g: 'nodes', label: 'Smallest height', t: 'num', min: 0, max: 320, step: 1, unit: 'px', def: 0, hint: 'No node is shorter than this; 0 lets each size from its lines' },
    { k: 'radiusCard', g: 'nodes', label: 'Corner radius', t: 'num', min: 0, max: 32, step: 0.5, unit: 'px', def: 8 },
    { k: 'border', g: 'nodes', label: 'Outline weight', t: 'num', min: 0, max: 6, step: 0.25, unit: 'px', def: 1 },
    { k: 'iconSize', g: 'nodes', label: 'Icon size', t: 'num', min: 0, max: 64, step: 1, unit: 'px', def: 26 },
    { k: 'iconX', g: 'nodes', label: 'Icon from left', t: 'num', min: 0, max: 80, step: 1, unit: 'px', def: 12 },
    { k: 'iconY', g: 'nodes', label: 'Icon from top', t: 'num', min: 0, max: 80, step: 1, unit: 'px', def: 12 },
    { k: 'iconStroke', g: 'nodes', label: 'Icon line weight', t: 'num', min: 0.5, max: 4, step: 0.1, unit: 'px', def: 1.5 },
    { k: 'barTop', g: 'nodes', label: 'First line from top', t: 'num', min: 0, max: 160, step: 1, unit: 'px', def: 46 },
    { k: 'barPitch', g: 'nodes', label: 'Line spacing', t: 'num', min: 2, max: 40, step: 1, unit: 'px', def: 14 },
    { k: 'barH', g: 'nodes', label: 'Line thickness', t: 'num', min: 1, max: 20, step: 0.5, unit: 'px', def: 6 },
    { k: 'barX', g: 'nodes', label: 'Lines from left', t: 'num', min: 0, max: 80, step: 1, unit: 'px', def: 14 },
    { k: 'barR', g: 'nodes', label: 'Line corners', t: 'num', min: 0, max: 10, step: 0.5, unit: 'px', def: 3 },
    { k: 'barScale', g: 'nodes', label: 'Line length', t: 'num', min: 20, max: 200, step: 1, unit: '%', def: 100 },
    { k: 'padIn', g: 'nodes', label: 'Space under lines', t: 'num', min: 0, max: 80, step: 1, unit: 'px', def: 18, when: (p, c) => c.nodes.some((n) => !n.h && autoH(n, p) >= (p.nodeH || 0)), hint: 'For nodes without a set height' },
    { k: 'badge', g: 'nodes', label: 'Badge size', t: 'num', min: 8, max: 60, step: 1, unit: 'px', def: 23, when: (p, c) => c.nodes.some((n) => n.badge && n.badge !== 'none') },
    { k: 'ghostDash', g: 'nodes', label: 'Pending outline dash', t: 'num', min: 1, max: 12, step: 0.5, unit: 'px', def: 4, when: (p, c) => c.nodes.some((n) => n.look === 'ghost') },

    // connectors
    { k: 'lineStyle', g: 'links', label: 'Shape', t: 'seg', opts: [['elbow', 'Elbow'], ['curve', 'Curve'], ['straight', 'Straight']], optsFor: { cycle: [['curve', 'Curve'], ['straight', 'Straight']] }, def: 'elbow', only: ['flow', 'cycle'] },
    { k: 'lineW', g: 'links', label: 'Line weight', t: 'num', min: 0.25, max: 8, step: 0.25, unit: 'px', def: 1 },
    { k: 'curve', g: 'links', label: 'Curve amount', t: 'num', min: 0, max: 100, step: 1, unit: '%', def: 50, only: ['flow', 'cycle'], when: (p) => p.lineStyle === 'curve' },
    { k: 'corner', g: 'links', label: 'Elbow rounding', t: 'num', min: 0, max: 30, step: 1, unit: 'px', def: 0, only: ['flow'], when: (p) => p.lineStyle === 'elbow' },
    { k: 'busAt', g: 'links', label: 'Where branches split', t: 'num', min: 5, max: 95, step: 1, unit: '%', def: 50, only: ['flow'], when: (p) => p.lineStyle === 'elbow', hint: 'Share of the gap before the split' },
    { k: 'arrow', g: 'links', label: 'Arrowheads', t: 'seg', opts: [['none', 'None'], ['end', 'Chevron'], ['dot', 'Dot']], def: 'none' },
    { k: 'arrowSize', g: 'links', label: 'Arrowhead size', t: 'num', min: 2, max: 20, step: 0.5, unit: 'px', def: 5, when: (p) => p.arrow !== 'none' },
    { k: 'dash', g: 'links', label: 'Dash length', t: 'num', min: 0, max: 20, step: 0.5, unit: 'px', def: 0, hint: '0 is a solid line' },
    { k: 'lineOpacity', g: 'links', label: 'Line strength', t: 'num', min: 10, max: 100, step: 1, unit: '%', def: 100 },
    { k: 'inset', g: 'links', label: 'Gap at the ends', t: 'num', min: 0, max: 30, step: 1, unit: 'px', def: 0 },
    { k: 'travelDot', g: 'links', label: 'A dot travels each line as it draws', t: 'switch', def: false },
    { k: 'dotR', g: 'links', label: 'Dot radius', t: 'num', min: 1, max: 8, step: 0.5, unit: 'px', def: 2.5, when: (p) => p.travelDot },

    // labels
    { k: 'labelPos', g: 'labels', label: 'Position', t: 'seg', opts: [['below', 'Below'], ['above', 'Above'], ['right', 'Right'], ['inside', 'Inside']], optsFor: { cycle: [['outside', 'Outside the ring'], ['below', 'Below'], ['above', 'Above'], ['inside', 'Inside']], hub: [['outside', 'Outside the ring'], ['below', 'Below'], ['above', 'Above'], ['inside', 'Inside']] }, def: 'below', when: (p, c) => c.type !== 'flow' || p.direction === 'h' },
    { k: 'labelFont', g: 'labels', label: 'Title typeface', t: 'select', opts: FONT_OPTS, def: 'Satoshi' },
    { k: 'font', g: 'labels', label: 'Detail typeface', t: 'select', opts: FONT_OPTS, def: 'Satoshi' },
    { k: 'labelSize', g: 'labels', label: 'Title size', t: 'num', min: 8, max: 32, step: 0.5, unit: 'px', def: 12 },
    { k: 'labelWeight', g: 'labels', label: 'Title weight', t: 'num', min: 300, max: 700, step: 100, def: 500 },
    { k: 'labelTrack', g: 'labels', label: 'Title letter spacing', t: 'num', min: -0.05, max: 0.3, step: 0.01, unit: 'em', def: 0.1 },
    { k: 'labelCaps', g: 'labels', label: 'Title in capitals', t: 'switch', def: true },
    { k: 'labelLH', g: 'labels', label: 'Title line height', t: 'num', min: 8, max: 48, step: 0.5, unit: 'px', def: 16 },
    { k: 'labelGap', g: 'labels', label: 'Space from node', t: 'num', min: 0, max: 60, step: 1, unit: 'px', def: 11 },
    { k: 'labelW', g: 'labels', label: 'Label width', t: 'num', min: 40, max: 320, step: 1, unit: 'px', def: 124 },
    { k: 'labelAlign', g: 'labels', label: 'Align', t: 'seg', opts: [['left', 'Left'], ['center', 'Centre']], def: 'left' },
    { k: 'subSize', g: 'labels', label: 'Detail size', t: 'num', min: 8, max: 28, step: 0.5, unit: 'px', def: 13, when: (p, c) => c.nodes.some((n) => n.sub) },
    { k: 'subWeight', g: 'labels', label: 'Detail weight', t: 'num', min: 300, max: 700, step: 100, def: 400, when: (p, c) => c.nodes.some((n) => n.sub) },
    { k: 'subLH', g: 'labels', label: 'Detail line height', t: 'num', min: 8, max: 40, step: 0.5, unit: 'px', def: 18, when: (p, c) => c.nodes.some((n) => n.sub) },
    { k: 'subGap', g: 'labels', label: 'Space above detail', t: 'num', min: 0, max: 30, step: 1, unit: 'px', def: 5, when: (p, c) => c.nodes.some((n) => n.sub) },

    // colours, as tokens
    { k: 'ground', g: 'colours', label: 'Ground', t: 'color', def: '#040405', token: '--ca-ground', hint: 'The case study page black (portfolio neutral 900)' },
    { k: 'card', g: 'colours', label: 'Node fill', t: 'color', def: '#0b0b0d', token: '--ca-card', hint: 'Portfolio neutral 850' },
    { k: 'stroke', g: 'colours', label: 'Node outline', t: 'color', def: '#434942', role: 'Border/Strong', token: '--ca-stroke' },
    { k: 'ink', g: 'colours', label: 'Lines and icons', t: 'color', def: '#c9cfc6', role: 'Icon/Title', token: '--ca-ink' },
    { k: 'strong', g: 'colours', label: 'Strong titles', t: 'color', def: '#eefae8', role: 'Text/Display', token: '--ca-strong' },
    { k: 'muted', g: 'colours', label: 'Titles and detail', t: 'color', def: '#a4aea3', role: 'Text/Secondary', token: '--ca-muted' },
    { k: 'skeleton', g: 'colours', label: 'Placeholder lines and bar track', t: 'color', def: '#222321', role: 'Progress/Track', token: '--ca-skel' },
    { k: 'accent', g: 'colours', label: 'Accent (moving dots, sweep, step bar)', t: 'color', def: '#39f145', role: 'Progress/Fill', token: '--ca-accent' },
    { k: 'accent2', g: 'colours', label: 'Second accent (the person)', t: 'color', def: '#d643fa', role: 'Calendar/Mondai event', token: '--ca-accent2' },
    { k: 'flag', g: 'colours', label: 'Flag on a wrong part', t: 'color', def: '#e7480d', role: 'Status/Alert', token: '--ca-flag' },
    { k: 'dark', g: 'colours', label: 'Emphasis fill', t: 'color', def: '#39f145', role: 'Action/Primary', token: '--ca-dark', when: (p, c) => c.nodes.some((n) => (n.look || (n.dark ? 'dark' : 'plain')) === 'dark') },
    { k: 'darkInk', g: 'colours', label: 'Emphasis icon', t: 'color', def: '#080908', role: 'Icon/On accent', token: '--ca-dark-ink', when: (p, c) => c.nodes.some((n) => (n.look || (n.dark ? 'dark' : 'plain')) === 'dark') },
    { k: 'darkSkeleton', g: 'colours', label: 'Emphasis lines', t: 'color', def: '#09c916', role: 'Action/Primary pressed', token: '--ca-dark-skel', when: (p, c) => c.nodes.some((n) => (n.look || (n.dark ? 'dark' : 'plain')) === 'dark') },
    { k: 'ghost', g: 'colours', label: 'Pending outline', t: 'color', def: '#5c675d', role: 'Border/Hover', token: '--ca-ghost', when: (p, c) => c.nodes.some((n) => n.look === 'ghost') },
    { k: 'slotColour', g: 'colours', label: 'Slot', t: 'color', def: '#121214', token: '--ca-slot', when: (p) => p.slot },

    // phone
    { k: 'narrowMode', g: 'phone', label: 'On narrow screens', t: 'seg', opts: [['stack', 'Turn it downward'], ['scale', 'Scale it down']], def: 'stack', only: ['flow'] },
    { k: 'narrowAt', g: 'phone', label: 'Switch below', t: 'num', min: 320, max: 900, step: 10, unit: 'px', def: 560, only: ['flow'], when: (p) => p.narrowMode === 'stack' },
    { k: 'narrowW', g: 'phone', label: 'Phone drawing width', t: 'num', min: 280, max: 480, step: 1, unit: 'px', def: 340, only: ['flow'], when: (p) => p.narrowMode === 'stack' },
    { k: 'narrowGap', g: 'phone', label: 'Space between steps', t: 'num', min: 12, max: 120, step: 1, unit: 'px', def: 36, only: ['flow'], when: (p) => p.narrowMode === 'stack' },

    // motion: nodes
    { k: 'nodeDur', g: 'timing', label: 'Duration', t: 'num', min: 0, max: 4000, step: 10, unit: 'ms', def: 900 },
    { k: 'rise', g: 'timing', label: 'Rise distance', t: 'num', min: -40, max: 60, step: 1, unit: 'px', def: 8, hint: 'How far a node settles upward' },
    { k: 'fromOpacity', g: 'timing', label: 'Starts at opacity', t: 'num', min: 0, max: 100, step: 1, unit: '%', def: 0 },
    { k: 'fromScale', g: 'timing', label: 'Starts at size', t: 'num', min: 50, max: 150, step: 1, unit: '%', def: 100 },
    { k: 'nodeEase', g: 'timing', label: 'Easing', t: 'ease', def: 'settle', opts: EASE_OPTS, custom: 'nodeEaseCustom' },
    { k: 'overlap', g: 'timing', label: 'Arrives once its lines are drawn this far', t: 'num', min: 0, max: 100, step: 1, unit: '%', def: 75 },
    { k: 'stagger', g: 'timing', label: 'Stagger inside a step', t: 'num', min: 0, max: 1500, step: 10, unit: 'ms', def: 0, when: (p, c) => c.type === 'hub' ? p.hubOrder === 'together' : branched(c), hint: 'Delay between nodes that arrive in the same step' },
    { k: 'stepMin', g: 'timing', label: 'Shortest step', t: 'num', min: 0, max: 5000, step: 10, unit: 'ms', def: 1300 },
    { k: 'badgePop', g: 'timing', label: 'Badges pop in after their node', t: 'switch', def: true },

    // motion: lines
    { k: 'lineBase', g: 'drawing', label: 'Base draw time', t: 'num', min: 0, max: 2000, step: 10, unit: 'ms', def: 260 },
    { k: 'linePer100', g: 'drawing', label: 'Extra time per 100 px', t: 'num', min: 0, max: 1000, step: 5, unit: 'ms', def: 110 },
    { k: 'lineMax', g: 'drawing', label: 'Longest draw', t: 'num', min: 100, max: 4000, step: 10, unit: 'ms', def: 900 },
    { k: 'lineEase', g: 'drawing', label: 'Easing', t: 'ease', def: 'draw', opts: EASE_OPTS, custom: 'lineEaseCustom' },
    { k: 'mergeWait', g: 'drawing', label: 'Shared line waits for branches', t: 'num', min: 0, max: 100, step: 1, unit: '%', def: 87, only: ['flow'], when: (p, c) => p.lineStyle === 'elbow' && branched(c) },

    // motion: order and trigger
    { k: 'order', g: 'order', label: 'Order', t: 'seg', opts: [['sequence', 'Step by step'], ['reverse', 'Reversed'], ['together', 'All at once']], def: 'sequence' },
    { k: 'delay', g: 'order', label: 'Delay before it starts', t: 'num', min: 0, max: 5000, step: 10, unit: 'ms', def: 0 },
    { k: 'pace', g: 'order', label: 'Pace', t: 'num', min: 25, max: 400, step: 5, unit: '%', def: 100, hint: 'Above 100 is slower' },
    { k: 'trigger', g: 'order', label: 'Starts', t: 'select', opts: [['view', 'When scrolled into view'], ['load', 'When the page loads'], ['click', 'On click'], ['hover', 'On hover']], def: 'view' },
    { k: 'threshold', g: 'order', label: 'Share visible to start', t: 'num', min: 5, max: 100, step: 1, unit: '%', def: 35, when: (p) => p.trigger === 'view' },
    { k: 'loop', g: 'order', label: 'Loop while it is in view', t: 'switch', def: false },
    { k: 'hold', g: 'order', label: 'Hold before looping', t: 'num', min: 0, max: 10000, step: 100, unit: 'ms', def: 2400, when: (p) => p.loop },
    { k: 'fade', g: 'order', label: 'Fade between loops', t: 'num', min: 0, max: 3000, step: 50, unit: 'ms', def: 700, when: (p) => p.loop },

    // step bar
    { k: 'showSteps', g: 'steps', label: 'Show the step bar', t: 'switch', def: true },
    { k: 'barGap', g: 'steps', label: 'Space above the bar', t: 'num', min: 0, max: 48, step: 1, unit: 'px', def: 16, when: (p) => p.showSteps },
  ];

  // does any step hold more than one node (a branch)?
  function branched(c) { const k = {}; for (const n of c.nodes) { const s = n.step || 0; k[s] = (k[s] || 0) + 1; if (k[s] > 1) return c.type === 'flow'; } return false; }
  const DEF = Object.fromEntries(FIELDS.map((f) => [f.k, f.def]));
  DEF.nodeEaseCustom = [0.22, 1, 0.36, 1];
  DEF.lineEaseCustom = [0.45, 0, 0.2, 1];
  const BAR_PATTERN = [60, 77, 46, 66, 53, 72];
  const ICON_OPTS = ['none', 'dots', 'grid', 'layout', 'list', 'spark', 'checks', 'check', 'filter', 'person', 'layers', 'loop', 'doc', 'code', 'flag', 'bolt', 'eye', 'chat', 'target'];
  const BADGE_OPTS = [['none', 'None'], ['person', 'Person'], ['check', 'Check'], ['dot', 'Dot']];

  // ---------- text measuring, so labels reserve their real height ----------
  const cv = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
  function lines(text, size, weight, track, caps, width, font) {
    if (!text) return 0;
    if (!cv) return 1;
    cv.font = `${weight} ${size}px "${font === 'inherit' ? 'Aspekta' : font}", ${/Mono/.test(font) ? 'monospace' : 'system-ui, sans-serif'}`;
    const t = caps ? text.toUpperCase() : text;
    const words = t.split(/\s+/);
    let n = 1, line = '';
    const w = (s) => cv.measureText(s).width + s.length * track * size;
    for (const word of words) {
      const next = line ? line + ' ' + word : word;
      if (line && w(next) > width + 0.5) { n++; line = word; } else line = next;
    }
    return n;
  }
  function labelBox(n, p) {
    const lw = p.labelW;
    const a = lines(n.label, p.labelSize, p.labelWeight, p.labelTrack, p.labelCaps, lw, p.labelFont);
    const b = lines(n.sub, p.subSize, p.subWeight, 0, false, lw, p.font);
    const h = a * p.labelLH + (b ? (a ? p.subGap : 0) + b * p.subLH : 0);
    return { w: lw, h };
  }

  function autoH(n, p) { return Math.max(p.barTop + Math.max(0, (n.bars || 0) - 1) * p.barPitch + p.barH + p.padIn, p.iconY * 2 + p.iconSize); }
  const nodeHeight = (n, p) => Math.max(p.nodeH || 0, n.h || autoH(n, p));
  const barWidths = (n, p, w) => Array.from({ length: n.bars || 0 }, (_, i) => Math.max(0, Math.min(Math.round(BAR_PATTERN[i % BAR_PATTERN.length] * p.barScale) / 100, (w || p.nodeW) - p.barX * 2)));

  // ---------- paths ----------
  function poly(pts, r) {
    if (!r || pts.length < 3) return 'M' + pts.map((q) => q.map((v) => +v.toFixed(2)).join(' ')).join('L');
    let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
      const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
      // an end segment has only this one corner, so the corner may use all of it
      const k = Math.min(r, i === 1 ? l1 : l1 / 2, i === pts.length - 2 ? l2 : l2 / 2);
      if (k < 0.01) { d += `L${bx.toFixed(2)} ${by.toFixed(2)}`; continue; }
      const p1 = [bx - ((bx - ax) / l1) * k, by - ((by - ay) / l1) * k], p2 = [bx + ((cx - bx) / l2) * k, by + ((cy - by) / l2) * k];
      d += `L${p1[0].toFixed(2)} ${p1[1].toFixed(2)}Q${bx.toFixed(2)} ${by.toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    const e = pts[pts.length - 1];
    return d + `L${e[0].toFixed(2)} ${e[1].toFixed(2)}`;
  }
  const plen = (pts) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
  function cubicLen(a, c1, c2, b) {
    let L = 0, prev = a;
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, u = 1 - t;
      const q = [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * b[k]);
      L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q;
    }
    return L;
  }
  function head(tip, from, size) {
    const dx = tip[0] - from[0], dy = tip[1] - from[1], l = Math.hypot(dx, dy) || 1;
    const ux = dx / l, uy = dy / l, s = size;
    const a = [tip[0] - ux * s - uy * s * 0.8, tip[1] - uy * s + ux * s * 0.8];
    const b = [tip[0] - ux * s + uy * s * 0.8, tip[1] - uy * s - ux * s * 0.8];
    return `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${tip[0].toFixed(2)} ${tip[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`;
  }
  function endMark(tip, from, p) {
    if (p.arrow === 'end') return head(tip, from, p.arrowSize);
    if (p.arrow === 'dot') return `M${tip[0].toFixed(2)} ${tip[1].toFixed(2)}L${(tip[0] + 0.01).toFixed(2)} ${tip[1].toFixed(2)}`;
    return null;
  }
  // a link from a to b; dir 'h' or 'v' sets which way an elbow or curve leaves; bus is the split position
  function link(a, b, p, dir, bus) {
    const ins = p.inset;
    const along = dir === 'h' ? 0 : 1;
    const A = a.slice(), B = b.slice();
    A[along] += ins; B[along] -= ins;
    let d, len, pre;
    if (p.lineStyle === 'curve') {
      const k = p.curve / 100, D = B[along] - A[along];
      const c1 = A.slice(), c2 = B.slice();
      c1[along] += D * k; c2[along] -= D * k;
      if (Math.abs(A[1 - along] - B[1 - along]) < 0.5) { d = poly([A, B]); len = plen([A, B]); }
      else { d = `M${A[0].toFixed(2)} ${A[1].toFixed(2)}C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${B[0].toFixed(2)} ${B[1].toFixed(2)}`; len = cubicLen(A, c1, c2, B); }
      pre = c2;
    } else if (p.lineStyle === 'straight' || Math.abs(A[1 - along] - B[1 - along]) < 0.5) {
      d = poly([A, B]); len = plen([A, B]); pre = A;
    } else {
      const m1 = A.slice(), m2 = B.slice();
      m1[along] = bus; m2[along] = bus;
      const pts = [A, m1, m2, B];
      d = poly(pts, p.corner); len = plen(pts); pre = m2;
    }
    return { d, len, head: endMark(B, pre, p) };
  }
  // the point on a node's edge along the line from its centre toward a point
  function edge(n, to) {
    const cx = n.x + n.w / 2, cy = n.y + n.h / 2, dx = to[0] - cx, dy = to[1] - cy;
    const s = Math.min(Math.abs(dx) > 1e-6 ? n.w / 2 / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-6 ? n.h / 2 / Math.abs(dy) : Infinity);
    return [cx + dx * s, cy + dy * s];
  }

  function placeLabel(n, p, out, pos) {
    if (n.inside) {
      const lw = n.w - p.barX * 2, lb = labelBox(n, { ...p, labelW: lw });
      n.lw = lw; n.lh = 0; n.lx = p.barX; n.ly = n.icon !== 'none' ? p.iconY + p.iconSize + 8 : p.barX; n.lin = lb.h;
      out.push(n); return;
    }
    const lb = labelBox(n, p);
    n.lw = lb.w; n.lh = lb.h;
    const al = p.labelAlign === 'center' ? (n.w - lb.w) / 2 : 0;
    if (pos === 'above') { n.lx = al; n.ly = -p.labelGap - lb.h; }
    else if (pos === 'right') { n.lx = n.w + p.labelGap; n.ly = Math.max(0, (n.h - lb.h) / 2); }
    else if (pos === 'outside') { n.lx = (n.w - lb.w) / 2; n.ly = n.h + p.labelGap; }
    else { n.lx = al; n.ly = n.h + p.labelGap; }
    if (!n.label && !n.sub) n.lh = 0;
    out.push(n);
  }
  function bounds(nodes) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const n of nodes) {
      x0 = Math.min(x0, n.x, n.x + (n.lh ? n.lx : 0)); y0 = Math.min(y0, n.y, n.y + (n.lh ? n.ly : 0));
      x1 = Math.max(x1, n.x + n.w, n.lh ? n.x + n.lx + n.lw : -Infinity); y1 = Math.max(y1, n.y + n.h, n.lh ? n.y + n.ly + n.lh : -Infinity);
    }
    return { x0, y0, x1, y1 };
  }
  function fit(scene, p) {
    // shift so the drawing sits inside its margins; the scene size follows
    const b = bounds(scene.nodes);
    const dx = p.padX - b.x0, dy = p.padTop - b.y0;
    const shift = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(+x + dx).toFixed(2)} ${(+y + dy).toFixed(2)}`);
    scene.nodes.forEach((n) => { n.x += dx; n.y += dy; });
    scene.links.forEach((l) => { l.d = shift(l.d); if (l.head) l.head = shift(l.head); });
    scene.w = Math.ceil(b.x1 - b.x0 + p.padX * 2);
    scene.h = Math.ceil(b.y1 - b.y0 + p.padTop + p.padBottom);
    return scene;
  }
  const look = (n) => n.look || (n.dark ? 'dark' : 'plain');
  const lposOf = (n, p) => n.lpos && n.lpos !== 'default' ? n.lpos : p.labelPos;
  function base(n, p) {
    const o = { label: n.label || '', sub: n.sub || '', icon: n.icon || 'none', badge: n.badge || 'none', dark: look(n) === 'dark', strong: look(n) === 'dark', ghost: look(n) === 'ghost', bars: barWidths(n, p), w: p.nodeW, h: nodeHeight(n, p), bd: p.badge, space: n.space || 0, lpos: lposOf(n, p) };
    if (o.lpos === 'inside' && (o.label || o.sub)) {
      // the words take the placeholder lines' place, and the node grows to hold them
      o.bars = []; o.inside = true;
      const lb = labelBox(o, { ...p, labelW: o.w - p.barX * 2 });
      const top = o.icon !== 'none' ? p.iconY + p.iconSize + 8 : p.barX;
      o.h = Math.max(n.h || 0, p.nodeH || 0, top + lb.h + p.barX);
    }
    return o;
  }

  // ---------- flow: columns of steps, branches inside a step ----------
  function flow(c, p) {
    const dir = p.direction;
    const steps = [...new Set(c.nodes.map((n) => n.step || 0))].sort((a, b) => a - b);
    const cols = steps.map((s) => c.nodes.map((n, i) => [n, i]).filter(([n]) => (n.step || 0) === s));
    const out = new Array(c.nodes.length);
    const pos = dir === 'v' ? 'below' : p.labelPos;
    const placed = [];
    // sizes first
    cols.forEach((col) => col.forEach(([n, i]) => { out[i] = { ...base(n, p), step: n.step || 0, idx: i }; }));
    const lab = (o) => { const lb = labelBox(o, p); return !o.inside && (o.label || o.sub) ? lb.h + p.labelGap : 0; };
    if (dir === 'h') {
      // centres along the cross axis, then line the columns up on one centre line
      const ext = cols.map((col) => {
        let c0 = 0; const cs = [];
        // a label hanging under a branch always keeps clear of the next branch
        col.forEach(([, i], k) => { const o = out[i]; if (k) { const pr = out[col[k - 1][1]]; c0 += pr.h / 2 + Math.max(p.rowGap, pos === 'below' && pr.lpos !== 'inside' ? lab(pr) + 8 : 0) + o.space + o.h / 2; } cs.push(c0); });
        return cs;
      });
      const top = Math.max(...cols.map((col, ci) => { const cs = ext[ci], f = out[col[0][1]]; return p.align === 'center' ? cs[cs.length - 1] / 2 + f.h / 2 : f.h / 2; }));
      cols.forEach((col, ci) => {
        const cs = ext[ci], D = cs[cs.length - 1];
        col.forEach(([, i], k) => {
          const o = out[i];
          o.x = ci * (p.nodeW + p.gap);
          o.y = (p.align === 'center' ? top - D / 2 : top) + cs[k] - o.h / 2;
          placeLabel(o, p, placed, o.lpos === 'default' ? pos : o.lpos);
        });
      });
    } else {
      // rows: each step is a row; branches sit side by side; labels sit under their node
      let y = 0;
      cols.forEach((col, ci) => {
        const W = col.reduce((s, [, i], k) => s + out[i].w + (k ? p.rowGap + out[i].space : 0), 0);
        let x = -W / 2;
        const rowH = Math.max(...col.map(([, i]) => out[i].h));
        const rowL = Math.max(...col.map(([, i]) => lab(out[i])));
        col.forEach(([, i], k) => {
          const o = out[i];
          if (k) x += p.rowGap + o.space;
          o.x = x; o.y = y + (rowH - o.h) / 2; x += o.w;
          placeLabel(o, p, placed, 'below');
          if (!o.inside) o.ly = rowH - (rowH - o.h) / 2 + p.labelGap;
        });
        y += rowH + rowL + p.gap;
      });
    }
    // links between neighbouring steps
    const links = [];
    const H = dir === 'h';
    const exitPt = (o) => (H ? [o.x + o.w, o.y + o.h / 2] : [o.x + o.w / 2, o.y + o.ly + (o.lh || 0) + (o.lh ? 6 : 0)]);
    const enterPt = (o) => (H ? [o.x, o.y + o.h / 2] : [o.x + o.w / 2, o.y]);
    for (let ci = 0; ci < cols.length - 1; ci++) {
      const src = cols[ci].map(([, i]) => out[i]), dst = cols[ci + 1].map(([, i]) => out[i]);
      const step = dst[0].step;
      const a0 = H ? Math.max(...src.map((o) => exitPt(o)[0])) : Math.max(...src.map((o) => exitPt(o)[1]));
      const b0 = H ? Math.min(...dst.map((o) => enterPt(o)[0])) : Math.min(...dst.map((o) => enterPt(o)[1]));
      const bus = a0 + (b0 - a0) * (p.busAt / 100);
      const ax = H ? 1 : 0;
      const add = (a, b, extra, into) => { const L = link(a, b, p, H ? 'h' : 'v', bus); links.push({ ...L, step, to: into ? into.idx : -1, ...extra }); return links.length - 1; };
      if (src.length === 1 && dst.length === 1) add(exitPt(src[0]), enterPt(dst[0]), {}, dst[0]);
      else if (dst.length === 1 || src.length === 1 || p.lineStyle !== 'elbow') {
        if (p.lineStyle !== 'elbow') { src.forEach((s) => dst.forEach((t) => add(exitPt(s), enterPt(t), {}, t))); continue; }
        if (dst.length === 1) {
          // branches run into the split point, then one shared line carries on once they are mostly there
          const t = enterPt(dst[0]);
          const branches = [], aligned = src.find((s) => Math.abs(exitPt(s)[ax] - t[ax]) < 0.5);
          src.forEach((s) => {
            if (s === aligned) return;
            const a = exitPt(s), mid = a.slice(); mid[1 - ax] = bus;
            const end = mid.slice(); end[ax] = t[ax];
            const pts = [a, mid, end];
            branches.push(links.push({ d: poly(pts, p.corner), len: plen(pts), step, head: null, to: dst[0].idx }) - 1);
          });
          const from = aligned ? exitPt(aligned) : (() => { const q = t.slice(); q[1 - ax] = bus; return q; })();
          const longest = branches.reduce((m, i) => (links[i].len > links[m].len ? i : m), branches[0]);
          add(from, t, branches.length ? { after: [longest, p.mergeWait / 100] } : {}, dst[0]);
        } else {
          // one source fans out: the first line runs the whole way, the others leave from the split point as it passes
          const s = exitPt(src[0]);
          const first = add(s, enterPt(dst[0]), {}, dst[0]);
          const toBus = Math.abs(bus - s[1 - ax]) / (links[first].len || 1);
          dst.slice(1).forEach((t) => { const q = s.slice(); q[1 - ax] = bus; add(q, enterPt(t), { after: [first, toBus] }, t); });
        }
      } else {
        // many to many: into the split point, then out to each
        const ins = src.map((s) => { const a = exitPt(s), m = a.slice(); m[1 - ax] = bus; const pts = [a, m]; return links.push({ d: poly(pts), len: plen(pts), step, head: null, to: -1 }) - 1; });
        const mid = (() => { const ys = src.map((s) => exitPt(s)[ax]); const q = [0, 0]; q[1 - ax] = bus; q[ax] = (Math.min(...ys) + Math.max(...ys)) / 2; return q; })();
        dst.forEach((t) => add(mid, enterPt(t), { after: [ins[0], 0.9] }, t));
      }
    }
    return fit({ nodes: out, links }, p);
  }

  // ---------- cycle and hub: nodes on a ring ----------
  function ring(c, p, hub) {
    const nodes = c.nodes.map((n, i) => ({ ...base(n, p), idx: i }));
    const R = p.radius, sgn = p.clockwise ? 1 : -1;
    const ringNodes = hub ? nodes.slice(1) : nodes;
    const N = ringNodes.length || 1;
    ringNodes.forEach((o, i) => {
      const a = ((p.startAngle + (sgn * 360 * i) / N) * Math.PI) / 180;
      o.x = Math.cos(a) * R - o.w / 2; o.y = Math.sin(a) * R - o.h / 2;
      o.step = hub ? (p.hubOrder === 'together' ? 1 : i + 1) : i;
    });
    if (hub && nodes[0]) { nodes[0].x = -nodes[0].w / 2; nodes[0].y = -nodes[0].h / 2; nodes[0].step = 0; }
    const placed = [];
    nodes.forEach((o, i) => {
      let pos = o.lpos;
      if (pos === 'outside') pos = hub && i === 0 ? 'below' : o.y + o.h / 2 < -R * 0.35 ? 'above' : 'below';
      placeLabel(o, p, placed, pos);
      if (pos === 'above' || pos === 'below') o.lx = (o.w - o.lw) / 2;
    });
    const links = [];
    const ctr = (o) => [o.x + o.w / 2, o.y + o.h / 2];
    const join = (A, B, step, name) => {
      const a = edge(A, ctr(B)), b = edge(B, ctr(A));
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const ux = dx / l, uy = dy / l;
      const a2 = [a[0] + ux * p.inset, a[1] + uy * p.inset], b2 = [b[0] - ux * p.inset, b[1] - uy * p.inset];
      let d, len, pre = a2;
      if (p.lineStyle === 'curve' && !hub) {
        const m = [(a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2];
        const out = Math.hypot(m[0], m[1]) || 1, k = (p.curve / 100) * l * 0.35;
        const q = [m[0] + (m[0] / out) * k, m[1] + (m[1] / out) * k];
        d = `M${a2[0].toFixed(2)} ${a2[1].toFixed(2)}Q${q[0].toFixed(2)} ${q[1].toFixed(2)} ${b2[0].toFixed(2)} ${b2[1].toFixed(2)}`;
        len = cubicLen(a2, [(a2[0] + 2 * q[0]) / 3, (a2[1] + 2 * q[1]) / 3], [(b2[0] + 2 * q[0]) / 3, (b2[1] + 2 * q[1]) / 3], b2); pre = q;
      } else { d = poly([a2, b2]); len = l; }
      links.push({ d, len, step, name, to: B.idx, head: endMark(b2, pre, p) });
    };
    if (hub) ringNodes.forEach((o) => join(nodes[0], o, o.step));
    else {
      for (let i = 1; i < N; i++) join(ringNodes[i - 1], ringNodes[i], ringNodes[i].step);
      if (p.closeLoop && N > 2) join(ringNodes[N - 1], ringNodes[0], N, 'Back to ' + (ringNodes[0].label || 'the start'));
    }
    return fit({ nodes, links }, p);
  }

  const TYPES = {
    flow: { name: 'Flow', blurb: 'Steps left to right, with branches that split and join', nodeFields: ['step'], layout: flow },
    cycle: { name: 'Cycle', blurb: 'Steps around a ring that loops back to the start', nodeFields: [], layout: (c, p) => ring(c, p, false),
      defaults: { radius: 160, nodeW: 112, padX: 40, padTop: 32, padBottom: 28, labelPos: 'outside', labelAlign: 'center', labelW: 132, lineStyle: 'curve', arrow: 'end', stepMin: 1000 } },
    hub: { name: 'Hub', blurb: 'One centre with spokes out to its parts', nodeFields: [], layout: (c, p) => ring(c, p, true),
      defaults: { radius: 190, nodeW: 112, padX: 40, padTop: 32, padBottom: 28, labelPos: 'outside', labelAlign: 'center', labelW: 132, stepMin: 700 } },
  };

  // ---------- story beats: the ten storytelling devices from the motion study, each with its own controls ----------
  // A concept is a short visual story. Its nodes arrive step by step; beats then play in order after them, each
  // with a one sentence caption for the step bar. Global beats (start faint, rest then retell, pace to be read)
  // change how the whole picture plays and take no time of their own. Defaults are the measured values, played.
  const DEVICES = {
    faint: { name: 'Start faint', blurb: 'The whole picture waits faint, so the reader sees the shape first', global: true,
      fields: [{ k: 'opacity', label: 'Waiting strength', min: 0, max: 80, step: 1, unit: '%', def: 25 }, { k: 'rise', label: 'Rise as it lights', min: 0, max: 20, step: 1, unit: 'px', def: 0 }] },
    wrong: { name: 'Wrong then right', blurb: 'A part shows dashed and flagged, then the right one takes its place', target: 'node', sentence: 'The wrong part is replaced',
      fields: [{ k: 'flag', label: 'Flag text', t: 'text', def: 'Not in the system' }, { k: 'flagDur', label: 'Flag drops in', min: 100, max: 2000, step: 10, unit: 'ms', def: 560 }, { k: 'swapAt', label: 'Swap after', min: 200, max: 6000, step: 50, unit: 'ms', def: 1900 }, { k: 'swapDur', label: 'Swap takes', min: 100, max: 3000, step: 10, unit: 'ms', def: 840 }] },
    sweep: { name: 'A sweep that reads', blurb: 'A line reads the picture top to bottom, the way a check reads a screen', target: 'nodeOrAll', sentence: 'A scan reads the picture',
      fields: [{ k: 'dur', label: 'Sweep time', min: 500, max: 8000, step: 50, unit: 'ms', def: 3990 }, { k: 'band', label: 'Band strength', min: 0, max: 30, step: 1, unit: '%', def: 5 }, { k: 'bandH', label: 'Band height', min: 0, max: 60, step: 1, unit: 'px', def: 12 }] },
    dot: { name: 'A dot that carries work', blurb: 'A dot runs the line into a part, carrying something there', target: 'node', sentence: 'Work moves to the next part',
      fields: [{ k: 'dur', label: 'Travel time', min: 200, max: 4000, step: 10, unit: 'ms', def: 1710 }, { k: 'r', label: 'Dot radius', min: 1, max: 8, step: 0.5, unit: 'px', def: 3 }, { k: 'edge', label: 'Fade at the ends', min: 0, max: 50, step: 1, unit: '%', def: 20 }] },
    person: { name: 'The person arrives', blurb: 'A person badge pops onto the part where a human decides', target: 'node', sentence: 'A person decides',
      fields: [{ k: 'dur', label: 'Pop time', min: 100, max: 2000, step: 10, unit: 'ms', def: 700 }, { k: 'from', label: 'Starts at size', min: 0, max: 100, step: 1, unit: '%', def: 60 }] },
    heavy: { name: 'One heavy shape', blurb: 'The one result that matters fills with ink; everything else stays outline', target: 'node', sentence: 'The result that matters lands',
      fields: [{ k: 'dur', label: 'Fill time', min: 100, max: 3000, step: 10, unit: 'ms', def: 840 }] },
    pulse: { name: 'Pulse to tie', blurb: 'A part already there dims and returns, to say it changed or ties to what just happened', target: 'node', sentence: 'The earlier part takes the change',
      fields: [{ k: 'dur', label: 'Pulse time', min: 200, max: 4000, step: 10, unit: 'ms', def: 1520 }, { k: 'low', label: 'Dims to', min: 0, max: 95, step: 1, unit: '%', def: 45 }] },
    drift: { name: 'Quiet running process', blurb: 'Small dots keep running a line in the background', target: 'node', sentence: 'The process keeps running',
      fields: [{ k: 'count', label: 'Dots', min: 1, max: 8, step: 1, def: 4 }, { k: 'period', label: 'One run takes', min: 500, max: 8000, step: 100, unit: 'ms', def: 3000 }, { k: 'r', label: 'Dot radius', min: 1, max: 6, step: 0.5, unit: 'px', def: 2.5 }] },
    rest: { name: 'Rest then retell', blurb: 'The finished picture holds, fades and the story starts again', global: true,
      fields: [{ k: 'hold', label: 'Hold the end', min: 0, max: 10000, step: 100, unit: 'ms', def: 2500 }, { k: 'fade', label: 'Fade out and in', min: 0, max: 3000, step: 50, unit: 'ms', def: 600 }] },
    pace: { name: 'Pace to be read', blurb: 'About one beat every two seconds, each named in the step bar', global: true,
      fields: [{ k: 'stepMin', label: 'Shortest beat', min: 0, max: 5000, step: 50, unit: 'ms', def: 1900 }, { k: 'pace', label: 'Pace of everything', min: 25, max: 400, step: 5, unit: '%', def: 100 }] },
  };
  const beatDefaults = (dev) => Object.fromEntries((DEVICES[dev] || { fields: [] }).fields.map((f) => [f.k, f.def]));
  const newBeat = (dev, node = 0) => ({ dev, node, sentence: DEVICES[dev].sentence || '', with: false, ...beatDefaults(dev) });

  // ---------- presets: the first one is measured from the reference diagram, with neutral labels ----------
  const PRESETS = [
    {
      id: 'five-step', name: 'Five step framework', builtIn: true, type: 'flow',
      note: 'Measured from the reference diagram at its own 1040 wide scale',
      p: {},
      nodes: [
        { label: 'Source', icon: 'dots', bars: 2, h: 80, step: 0 },
        { label: 'Parts', icon: 'grid', bars: 2, h: 80, step: 0 },
        { label: 'Patterns', icon: 'layout', bars: 2, h: 80, step: 0 },
        { label: 'Rules and guidance', icon: 'list', bars: 4, h: 112, step: 1 },
        { label: 'Build', sub: 'One short line on what happens here', icon: 'spark', bars: 5, h: 128, step: 2 },
        { label: 'Review', sub: 'A second short line of detail', icon: 'checks', bars: 4, h: 112, step: 3 },
        { label: 'Release', icon: 'check', bars: 4, h: 120, dark: true, step: 4 },
        { label: 'Follow up', icon: 'filter', bars: 3, h: 96, badge: 'person', space: 32, step: 4 },
      ],
    },
    {
      id: 'loop', name: 'Four part loop', builtIn: true, type: 'cycle', p: {},
      nodes: [
        { label: 'Plan', icon: 'doc', bars: 2 }, { label: 'Build', icon: 'spark', bars: 2 },
        { label: 'Check', icon: 'checks', bars: 2 }, { label: 'Learn', icon: 'eye', bars: 2 },
      ],
    },
    {
      id: 'hub', name: 'Centre and parts', builtIn: true, type: 'hub', p: {},
      nodes: [
        { label: 'System', icon: 'layers', bars: 3, dark: true, lpos: 'inside' }, { label: 'Tokens', icon: 'dots', bars: 2 },
        { label: 'Parts', icon: 'grid', bars: 2 }, { label: 'Rules', icon: 'list', bars: 2 },
        { label: 'Checks', icon: 'checks', bars: 2 }, { label: 'Patterns', icon: 'layout', bars: 2 },
      ],
    },
    {
      id: 'reads', name: 'A check reads a surface', builtIn: true, type: 'flow', note: 'Style of the reference check diagram',
      p: { nodeW: 132, gap: 72, rowGap: 18, padX: 48, slot: true },
      story: 'A scan reads a surface, one part is flagged and replaced, the rules tick off and the result lands.',
      captions: ['The surface is there', 'The rules wait', 'The result waits'],
      nodes: [
        { label: 'Surface', icon: 'layout', bars: 5, h: 150, step: 0 },
        { label: 'Part', icon: 'grid', bars: 1, step: 0 },
        { label: 'Rule one', icon: 'check', bars: 0, step: 1, lpos: 'inside' },
        { label: 'Rule two', icon: 'check', bars: 0, step: 1, lpos: 'inside' },
        { label: 'Rule three', icon: 'check', bars: 0, step: 1, lpos: 'inside' },
        { label: 'Result', icon: 'checks', bars: 2, step: 2 },
      ],
      beats: [
        { ...newBeat('faint'), opacity: 25 }, newBeat('pace'), { ...newBeat('sweep', -1), sentence: 'A scan reads the surface' },
        { ...newBeat('wrong', 1), sentence: 'One part is flagged and swapped' }, { ...newBeat('pulse', 2), sentence: 'The rules tick off' },
        { ...newBeat('heavy', 5), sentence: 'The result lands' }, newBeat('rest'),
      ],
    },
    {
      id: 'carries', name: 'Work moves and comes back', builtIn: true, type: 'cycle', note: 'Style of the reference flow diagram',
      p: { radius: 150, slot: true },
      story: 'The source lights up, work moves to a second stage and on to a list, a person decides and the decision goes back to the source.',
      nodes: [
        { label: 'Source', icon: 'layers', bars: 3 }, { label: 'Stage', icon: 'checks', bars: 2 }, { label: 'List', icon: 'list', bars: 2 },
      ],
      beats: [
        newBeat('faint'), newBeat('pace'), { ...newBeat('dot', 1), sentence: 'Work moves to the stage' }, { ...newBeat('dot', 2), sentence: 'New items reach the list' },
        { ...newBeat('person', 2), sentence: 'The owner decides' }, { ...newBeat('pulse', 0), sentence: 'The decision goes back to the source' }, newBeat('rest'),
      ],
    },
    {
      id: 'splits', name: 'One decision, four outcomes', builtIn: true, type: 'flow', note: 'Style of the reference branch diagram',
      p: { rowGap: 20, gap: 64, slot: true },
      story: 'Work is checked and reaches a decision, a person sorts it into four outcomes, one waits, and the outcomes join back.',
      nodes: [
        { label: 'Check', icon: 'checks', bars: 2, step: 0 },
        { label: 'Decide', icon: 'filter', bars: 2, step: 1 },
        { label: 'Outcome one', icon: 'none', bars: 0, step: 2, lpos: 'inside' },
        { label: 'Outcome two', icon: 'none', bars: 0, step: 2, lpos: 'inside' },
        { label: 'Outcome three', icon: 'none', bars: 0, step: 2, lpos: 'inside' },
        { label: 'Waits', icon: 'none', bars: 0, step: 2, look: 'ghost', lpos: 'inside' },
        { label: 'Joins back', icon: 'layers', bars: 2, step: 3 },
      ],
      beats: [
        newBeat('faint'), newBeat('pace'), { ...newBeat('dot', 1), sentence: 'Work crosses to the decision' },
        { ...newBeat('person', 1), sentence: 'A person sorts it' }, { ...newBeat('pulse', 4), sentence: 'One outcome ties to the one that waits' },
        { ...newBeat('drift', 6), sentence: 'Joined work keeps flowing' }, newBeat('rest'),
      ],
    },
  ];

  // a value set for a concept: field defaults, then the type's own, then the concept's
  const params = (c) => ({ ...DEF, ...(TYPES[c.type].defaults || {}), ...(c.p || {}) });

  // everything the player needs, for the editor and for an export
  function toData(c, uid) {
    const p = params(c);
    const T = TYPES[c.type] || TYPES.flow;
    const wide = { ...T.layout(c, p), uid: uid + 'w' };
    let narrow = null;
    if (c.type === 'flow' && p.narrowMode === 'stack') {
      const steps = [...new Set(c.nodes.map((n) => n.step || 0))];
      const most = Math.max(1, ...steps.map((s) => c.nodes.filter((n) => (n.step || 0) === s).length));
      const pad = 16, rg = Math.min(p.rowGap, 14);
      const w = Math.min(p.nodeW * 1.25, (p.narrowW - pad * 2 - (most - 1) * rg) / most);
      const q = { ...p, direction: 'v', nodeW: w, labelW: w, rowGap: rg, gap: p.narrowGap, padX: pad, padTop: pad, padBottom: pad, align: 'center' };
      narrow = { ...flow(c, q), uid: uid + 'n' };
    }
    // beat times are already the played values, so the pace beat defaults to 100 and leans on its shortest beat
    // beats: globals change the whole play; the rest are timed and drawn by the player
    const beats = (c.beats || []).filter((b) => DEVICES[b.dev]).map((b) => ({ ...beatDefaults(b.dev), ...b }));
    const g0 = (dev) => beats.find((b) => b.dev === dev);
    const story = { beats: beats.filter((b) => !DEVICES[b.dev].global && (DEVICES[b.dev].target !== 'node' || (b.node >= 0 && b.node < c.nodes.length))), captions: c.captions || [], text: c.story || '' };
    for (const sc of [wide, narrow]) if (sc) story.beats.forEach((b) => { if (b.dev === 'person' && sc.nodes[b.node] && sc.nodes[b.node].badge === 'none') { sc.nodes[b.node].badge = 'person'; } });
    const out = {
      scenes: { wide, narrow }, story, narrowMode: c.type === 'flow' ? p.narrowMode : 'scale', narrowAt: p.narrowAt,
      font: p.font === 'inherit' ? 'inherit' : `"${p.font}", system-ui, sans-serif`,
      labelFont: p.labelFont === 'inherit' ? 'inherit' : `"${p.labelFont}", ${/Mono/.test(p.labelFont) ? 'ui-monospace, monospace' : 'system-ui, sans-serif'}`,
      fonts: [...new Set([p.font, p.labelFont])].filter((f) => f !== 'inherit'),
      tokens: Object.fromEntries(FIELDS.filter((f) => f.t === 'color').map((f) => [f.k, p[f.k]])),
      shape: {
        border: p.border, radius: p.radiusCard, iconX: p.iconX, iconY: p.iconY, iconSize: p.iconSize, iconStroke: (p.iconStroke * 24) / Math.max(1, p.iconSize),
        barX: p.barX, barH: p.barH, barR: p.barR, barTop: p.barTop, barPitch: p.barPitch, badge: p.badge,
        labelW: p.labelW, labelSize: p.labelSize, labelLH: p.labelLH, labelWeight: p.labelWeight, labelTrack: p.labelTrack, labelCaps: p.labelCaps,
        labelAlign: p.labelAlign, subSize: p.subSize, subLH: p.subLH, subWeight: p.subWeight, subGap: p.subGap,
        lineW: p.lineW, dash: p.dash, lineOpacity: p.lineOpacity / 100, frameR: p.frameR, slot: p.slot, slotPad: p.slotPad, ghostDash: p.ghostDash,
        travelDot: p.travelDot, dotR: p.dotR, arrow: p.arrow, arrowSize: p.arrowSize, barGap: p.barGap,
      },
      motion: {
        delay: p.delay, pace: p.pace / 100, nodeDur: p.nodeDur, rise: p.rise, fromOpacity: p.fromOpacity / 100, fromScale: p.fromScale / 100,
        nodeEase: p.nodeEase, nodeEaseCustom: p.nodeEaseCustom, overlap: p.overlap / 100, stagger: p.stagger, stepMin: p.stepMin,
        lineBase: p.lineBase, linePer100: p.linePer100, lineMax: p.lineMax, lineEase: p.lineEase, lineEaseCustom: p.lineEaseCustom,
        order: p.order, trigger: p.trigger, threshold: p.threshold / 100, loop: p.loop, hold: p.hold, fade: p.fade, showSteps: p.showSteps, badgePop: p.badgePop,
      },
    };
    const m = out.motion;
    if (g0('faint')) { m.fromOpacity = g0('faint').opacity / 100; m.rise = g0('faint').rise; }
    if (g0('rest')) { m.loop = true; m.hold = g0('rest').hold; m.fade = g0('rest').fade; }
    if (g0('pace')) { m.pace = g0('pace').pace / 100; m.stepMin = g0('pace').stepMin; }
    return out;
  }

  g.CA = { MONDAI_ROLES, THEMES, FONT_OPTS, GROUPS, FIELDS, DEF, TYPES, PRESETS, ICON_OPTS, BADGE_OPTS, BAR_PATTERN, params, toData, nodeHeight, branched, DEVICES, newBeat, beatDefaults };
})(typeof window !== 'undefined' ? window : globalThis);
