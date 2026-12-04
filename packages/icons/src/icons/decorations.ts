import { createIcon } from '../create-icon';

/*
 * Decoration icons. See winter-weather.ts for the authoring rules.
 */

export const ChristmasTree = /*#__PURE__*/ createIcon({
  name: 'christmas-tree',
  category: 'decorations',
  symbol: 'commercial',
  tags: ['tree', 'christmas', 'decorated', 'ornaments', 'lights'],
  animation: 'twinkle',
  colors: { a: '#1f7a45', b: '#8b5a2b', c: '#f8b229', d: '#d42a2e' },
  ink: '#0f3d24',
  shapes: [
    ['c', 'M12 2.2l1.1 2.3 2.5.3-1.8 1.8.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.8 2.5-.3z'],
    ['a', 'M12 6.5 18.2 12.5H5.8z'],
    ['a', 'M12 10 19.2 16.5H4.8z'],
    ['a', 'M12 14 20.2 20.5H3.8z'],
    ['b', 'M10.6 20h2.8v2.2h-2.8z'],
    ['d', 'c', 9.5, 11.5, 0.85],
    ['d', 'c', 14.5, 13.5, 0.85],
    ['d', 'c', 8.5, 16.5, 0.85],
    ['d', 'c', 15.5, 17.5, 0.85],
  ],
});

export const Ornament = /*#__PURE__*/ createIcon({
  name: 'ornament',
  category: 'decorations',
  symbol: 'commercial',
  tags: ['ornament', 'bauble', 'ball', 'decoration', 'christmas'],
  animation: 'sway',
  colors: { a: '#d42a2e', b: '#e2b93b' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'c', 12, 14, 7],
    ['b', 'r', 9.5, 5.5, 5, 2.2, 0.5],
    ['l', 'M12 5.5V3.2'],
    ['l', 'M10.5 3.2c.5.5.9.8 1.5.8s1-.3 1.5-.8'],
    ['k', 'M5.5 13.5h13'],
    ['k', 'M7.5 11.2c1.5.8 3.2 1.2 4.5 1.2s3-.4 4.5-1.2'],
  ],
});

export const Wreath = /*#__PURE__*/ createIcon({
  name: 'wreath',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['wreath', 'evergreen', 'bow', 'door', 'circle'],
  animation: 'pulse',
  colors: { a: '#1f7a45', b: '#d42a2e' },
  ink: '#0f3d24',
  shapes: [
    ['a', 'M12 2.5A9.5 9.5 0 1 0 12 21.5 9.5 9.5 0 1 0 12 2.5zm0 4.5A5 5 0 1 1 12 17a5 5 0 1 1 0-10z'],
    ['b', 'M9.5 17.5c0-1.2.9-2.2 2.5-2.2s2.5 1 2.5 2.2c0 1.8-2.5 3.5-2.5 3.5S9.5 19.3 9.5 17.5z'],
    ['b', 'c', 8.5, 8.5, 0.9],
    ['b', 'c', 15.5, 8.5, 0.9],
    ['b', 'c', 17.5, 13.5, 0.9],
    ['b', 'c', 6.5, 13.5, 0.9],
  ],
});

export const Garland = /*#__PURE__*/ createIcon({
  name: 'garland',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['garland', 'swag', 'greenery', 'hanging', 'decoration'],
  animation: 'sway',
  colors: { a: '#1f7a45', b: '#d42a2e' },
  ink: '#0f3d24',
  shapes: [
    ['a', 'M2.5 5.5c2.5 4 5 6 9.5 6s7-2 9.5-6c-2 1.5-4 2.5-5.5 2.5-1.8 0-3.2-1.2-4-2.5-.8 1.3-2.2 2.5-4 2.5-1.5 0-3.5-1-5.5-2.5z'],
    ['a', 'M2.5 10.5c2.5 3.5 5 5.5 9.5 5.5s7-2 9.5-5.5c-2 1.2-4 2-5.5 2-1.8 0-3.2-1-4-2.2-.8 1.2-2.2 2.2-4 2.2-1.5 0-3.5-.8-5.5-2z'],
    ['b', 'c', 6.5, 7.5, 1],
    ['b', 'c', 12, 7.8, 1],
    ['b', 'c', 17.5, 7.5, 1],
  ],
});

export const LightString = /*#__PURE__*/ createIcon({
  name: 'light-string',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['lights', 'string', 'bulbs', 'twinkle', 'decoration'],
  animation: 'twinkle',
  colors: { a: '#d42a2e', b: '#2f6fd6', c: '#f8b229', d: '#d42a2e' },
  ink: '#34495e',
  shapes: [
    ['l', 'M2.5 6.5c3 2.5 5.5 3.5 9.5 3.5s6.5-1 9.5-3.5'],
    ['a', 'M4.5 8.2c0-1 .6-1.5 1.5-1.5s1.5.5 1.5 1.5c0 1.4-1.5 2.8-1.5 2.8S4.5 9.6 4.5 8.2z'],
    ['c', 'M9 9.5c0-1 .6-1.5 1.5-1.5s1.5.5 1.5 1.5c0 1.4-1.5 2.8-1.5 2.8S9 10.9 9 9.5z'],
    ['b', 'M13.5 9.5c0-1 .6-1.5 1.5-1.5s1.5.5 1.5 1.5c0 1.4-1.5 2.8-1.5 2.8S13.5 10.9 13.5 9.5z'],
    ['d', 'M18 8.2c0-1 .6-1.5 1.5-1.5s1.5.5 1.5 1.5c0 1.4-1.5 2.8-1.5 2.8S18 9.6 18 8.2z'],
    ['l', 'M5.2 15.5h.01'],
    ['l', 'M12 17h.01'],
    ['l', 'M18.5 15.5h.01'],
  ],
});

export const LightBulb = /*#__PURE__*/ createIcon({
  name: 'light-bulb',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['bulb', 'light', 'lamp', 'holiday', 'glow'],
  animation: 'twinkle',
  colors: { a: '#34495e', c: '#f8b229' },
  ink: '#1a2530',
  shapes: [
    ['a', 'r', 9.5, 2.5, 5, 3.5, 0.4],
    ['k', 'M10.2 3.5h3.6'],
    ['k', 'M10.2 4.8h3.6'],
    ['c', 'M8.5 6.5c0-1.5 1.5-2.5 3.5-2.5s3.5 1 3.5 2.5c0 2.5-2.2 4.5-2.2 6.5h-2.6c0-2-2.2-4-2.2-6.5z'],
    ['l', 'M12 2.5V1.5'],
  ],
});

export const Bow = /*#__PURE__*/ createIcon({
  name: 'bow',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['bow', 'ribbon', 'gift', 'knot', 'decoration'],
  animation: 'pulse',
  colors: { a: '#d42a2e', b: '#b01f23' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M3.5 8.5c0-2.2 2.2-4 4.8-4 1.8 0 3.2 1 3.7 2.5C11.5 5.5 13 4.5 14.8 4.5c2.6 0 4.8 1.8 4.8 4 0 2.5-3.5 5-7.6 7.2C7 13.5 3.5 11 3.5 8.5z'],
    ['b', 'c', 12, 10.5, 2.2],
    ['a', 'M8.5 14.5 12 12.5l3.5 2 1.5 5.5-5-2.2-5 2.2z'],
  ],
});

export const Bell = /*#__PURE__*/ createIcon({
  name: 'bell',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['bell', 'jingle', 'ring', 'christmas', 'metal'],
  animation: 'ring',
  colors: { a: '#e2b93b', b: '#d42a2e' },
  ink: '#8a6a1a',
  shapes: [
    ['a', 'M7.5 9.5c0-3.2 1.8-5.5 4.5-5.5s4.5 2.3 4.5 5.5c0 3.5 1.5 5.5 2.2 6.5H5.3c.7-1 2.2-3 2.2-6.5z'],
    ['a', 'M5.5 16.5h13c.6 0 1 .4 1 1v.8c0 .6-.4 1-1 1h-13c-.6 0-1-.4-1-1v-.8c0-.6.4-1 1-1z'],
    ['b', 'M10.5 3.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5c0 1.2-1.5 2-1.5 2S10.5 4.7 10.5 3.5z'],
    ['l', 'M12 18.5v2'],
    ['a', 'c', 12, 21, 0.9],
  ],
});

export const Candle = /*#__PURE__*/ createIcon({
  name: 'candle',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['candle', 'flame', 'wax', 'light', 'pillar'],
  animation: 'flicker',
  colors: { a: '#f3ead2', b: '#e2b93b', c: '#ffb327' },
  ink: '#8a6a1a',
  shapes: [
    ['b', 'e', 12, 20.5, 5.5, 1.5],
    ['a', 'M9.2 8.5h5.6v11.2c0 .6-.4 1-1 1h-3.6c-.6 0-1-.4-1-1z'],
    ['k', 'M13.5 11.5c0 1.5-.5 2.5-1.2 2.5'],
    ['c', 'M12 3.5c1.2 1.5 1.8 2.8 1.8 4 0 1.2-.8 2-1.8 2s-1.8-.8-1.8-2c0-1.2.6-2.5 1.8-4z'],
    ['l', 'M12 7.5v1'],
  ],
});

export const Star = /*#__PURE__*/ createIcon({
  name: 'star',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['star', 'five', 'point', 'gold', 'decoration'],
  animation: 'twinkle',
  colors: { a: '#f8b229' },
  ink: '#8a6a1a',
  shapes: [
    // Regular pentagram: circumradius 10, inner ~4.2 about (12, 12.5)
    ['a', 'M12 2.5l2.35 7.23h7.6l-6.15 4.47 2.35 7.23L12 17l-6.15 4.43 2.35-7.23-6.15-4.47h7.6z'],
  ],
});

export const SnowGlobe = /*#__PURE__*/ createIcon({
  name: 'snow-globe',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['snow', 'globe', 'glass', 'scene', 'winter'],
  animation: 'sway',
  colors: { a: '#dff3fb', b: '#8b5a2b', d: '#1f7a45' },
  ink: '#3b6a7a',
  shapes: [
    ['a', 'c', 12, 10.5, 7.5],
    ['b', 'M6.5 17.5h11c.8 0 1.4.6 1.4 1.4v1.8c0 .8-.6 1.4-1.4 1.4h-11c-.8 0-1.4-.6-1.4-1.4v-1.8c0-.8.6-1.4 1.4-1.4z'],
    ['d', 'M12 8.5 14.5 13.5h-5z'],
    ['d', 'M10.8 13h2.4v1.8h-2.4z'],
    ['l', 'M8.5 9.5h.01'],
    ['l', 'M15.5 8.2h.01'],
    ['l', 'M14 12h.01'],
  ],
});

export const Poinsettia = /*#__PURE__*/ createIcon({
  name: 'poinsettia',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['poinsettia', 'flower', 'red', 'christmas', 'plant'],
  animation: 'pulse',
  colors: { a: '#d42a2e', b: '#1f7a45', d: '#f8b229' },
  ink: '#5e1a1a',
  shapes: [
    ['b', 'M12 4.5 14.5 10 12 12 9.5 10z'],
    ['b', 'M19.5 12 14 14.5 12 12l2.5-2.5z'],
    ['b', 'M12 19.5 9.5 14 12 12l2.5 2.5z'],
    ['b', 'M4.5 12 10 9.5 12 12l-2.5 2.5z'],
    ['a', 'M12 5.5 13.8 10.5 12 12l-1.8-1.5z'],
    ['a', 'M18.5 12 13.5 13.8 12 12l1.5-1.8z'],
    ['a', 'M12 18.5 10.2 13.5 12 12l1.8 1.5z'],
    ['a', 'M5.5 12 10.5 10.2 12 12l-1.5 1.8z'],
    ['a', 'M15.5 6.5 15.2 11.2 12 12l1.2-2.8z'],
    ['a', 'M17.5 15.5 12.8 15.2 12 12l2.8 1.2z'],
    ['a', 'M8.5 17.5 8.8 12.8 12 12l-1.2 2.8z'],
    ['a', 'M6.5 8.5 11.2 8.8 12 12l-2.8-1.2z'],
    ['d', 'c', 12, 12, 1.2],
    ['d', 'c', 10.8, 11.2, 0.55],
    ['d', 'c', 13.2, 11.2, 0.55],
  ],
});

export const Bunting = /*#__PURE__*/ createIcon({
  name: 'bunting',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['bunting', 'flags', 'pennant', 'party', 'string'],
  animation: 'sway',
  colors: { a: '#d42a2e', b: '#1f7a45', d: '#f8b229' },
  ink: '#34495e',
  shapes: [
    ['l', 'M2.5 5.5c4 2.5 7.5 3.5 9.5 3.5s5.5-1 9.5-3.5'],
    ['a', 'M3.5 6.2 5.5 13 7.5 6.5z'],
    ['b', 'M7.8 7.2 9.8 14 11.8 7.8z'],
    ['d', 'M12.2 7.8 14.2 14 16.2 7.2z'],
    ['a', 'M16.5 6.5 18.5 13 20.5 6.2z'],
  ],
});

export const Tinsel = /*#__PURE__*/ createIcon({
  name: 'tinsel',
  category: 'decorations',
  symbol: 'seasonal',
  tags: ['tinsel', 'garland', 'sparkle', 'shiny', 'decoration'],
  animation: 'twinkle',
  colors: {},
  ink: '#b8922e',
  shapes: [
    ['l', 'M2.5 8.5c3 3 6 4.5 9.5 4.5s6.5-1.5 9.5-4.5'],
    ['l', 'M5.5 7.2v3.2'],
    ['l', 'M8.5 8.5v3.5'],
    ['l', 'M12 9.2v3.8'],
    ['l', 'M15.5 8.5v3.5'],
    ['l', 'M18.5 7.2v3.2'],
    ['l', 'M4.5 9.5l1.2-1.5'],
    ['l', 'M10.5 10.5l1.2-1.5'],
    ['l', 'M16.5 9.5l1.2-1.5'],
    ['l', 'M7.5 16.5h.01'],
    ['l', 'M16.5 17.5h.01'],
  ],
});
