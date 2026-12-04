import { createIcon } from '../create-icon';

/*
 * Winter weather icons.
 *
 * Authoring rules for every icon file (see docs/icons.md):
 *  - 24 x 24 grid, artwork kept inside 2..22 where possible, never outside 1..23.
 *  - Stroke geometry: 1.5 unit round strokes. Draw centre lines, not outlines of strokes.
 *  - Roles: a to f are closed masses, l is a stroke-only line, k is detail on top of a mass.
 *    Role c is reserved for a flame or light source when the icon has one.
 *  - A dot is a zero-length line: 'M12 8h.01'.
 *  - Shapes paint in array order, so put background masses first.
 */

export const Snowflake = /*#__PURE__*/ createIcon({
  name: 'snowflake',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['snow', 'flake', 'winter', 'cold', 'frost'],
  animation: 'spin',
  colors: {},
  ink: '#4aa3cf',
  shapes: [
    ['l', 'M12 2v20'],
    ['l', 'M3.34 7l17.32 10'],
    ['l', 'M3.34 17 20.66 7'],
    ['l', 'M9.5 4 12 6.5 14.5 4'],
    ['l', 'M17.68 5.83l-.92 3.42 3.42.92'],
    ['l', 'M20.18 13.83l-3.42.92.92 3.42'],
    ['l', 'M14.5 20 12 17.5 9.5 20'],
    ['l', 'M3.82 13.83l3.42.92-.92 3.42'],
    ['l', 'M6.32 5.83l.92 3.42-3.42.92'],
  ],
});

export const SnowflakeFine = /*#__PURE__*/ createIcon({
  name: 'snowflake-fine',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['snow', 'flake', 'crystal', 'winter', 'hexagon'],
  animation: 'spin',
  colors: { a: '#dff3fb' },
  ink: '#3b8fbd',
  shapes: [
    ['a', 'M12 9l2.6 1.5v3L12 15l-2.6-1.5v-3z'],
    ['l', 'M12 9V2.5'],
    ['l', 'M14.6 10.5l5.63-3.25'],
    ['l', 'M14.6 13.5l5.63 3.25'],
    ['l', 'M12 15v6.5'],
    ['l', 'M9.4 13.5l-5.63 3.25'],
    ['l', 'M9.4 10.5 3.77 7.25'],
    ['l', 'M10.4 5.5h3.2'],
    ['l', 'M16.83 7.36l1.6 2.78'],
    ['l', 'M18.43 13.86l-1.6 2.78'],
    ['l', 'M10.4 18.5h3.2'],
    ['l', 'M5.57 13.86l1.6 2.78'],
    ['l', 'M7.17 7.36l-1.6 2.78'],
  ],
});

export const Snowfall = /*#__PURE__*/ createIcon({
  name: 'snowfall',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['snow', 'flakes', 'falling', 'flurry', 'winter'],
  animation: 'float',
  colors: {},
  ink: '#4aa3cf',
  shapes: [
    ['l', 'M8 4v8'],
    ['l', 'M4.54 6l6.92 4'],
    ['l', 'M4.54 10l6.92-4'],
    ['l', 'M17 10.5v6'],
    ['l', 'M14.4 12l5.2 3'],
    ['l', 'M14.4 15l5.2-3'],
    ['l', 'M8.5 16.5v4'],
    ['l', 'M6.77 17.5l3.46 2'],
    ['l', 'M6.77 19.5l3.46-2'],
    ['l', 'M16 5h.01'],
    ['l', 'M14 20.5h.01'],
  ],
});

export const Snowman = /*#__PURE__*/ createIcon({
  name: 'snowman',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['snow', 'winter', 'frosty', 'carrot', 'hat'],
  animation: 'sway',
  colors: { a: '#ffffff', b: '#34495e', c: '#f39c12' },
  ink: '#34495e',
  shapes: [
    ['l', 'M7.4 14.6 4.5 12.5'],
    ['l', 'M16.6 14.6l2.9-2.1'],
    ['a', 'c', 12, 16.5, 5],
    ['a', 'c', 12, 8.6, 3],
    ['b', 'r', 9.8, 2.4, 4.4, 3.2, 0.5],
    ['l', 'M8.5 5.6h7'],
    ['c', 'M12 9.1l2.4.6-2.4.5z'],
    ['k', 'M10.9 8h.01'],
    ['k', 'M13.1 8h.01'],
    ['k', 'M12 14.5h.01'],
    ['k', 'M12 17h.01'],
    ['k', 'M12 19.5h.01'],
  ],
});

export const Icicles = /*#__PURE__*/ createIcon({
  name: 'icicles',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['ice', 'frozen', 'cold', 'winter', 'drip'],
  animation: 'float',
  colors: { a: '#9fd8ef', b: '#ffffff' },
  ink: '#3b8fbd',
  shapes: [
    ['a', 'M4.5 5.5 6 13l1.5-7.5z'],
    ['a', 'M8.5 5.5 10.5 19l2-13.5z'],
    ['a', 'M13.5 5.5 15 11.5l1.5-6z'],
    ['a', 'M17 5.5l1.5 10 1.5-10z'],
    ['b', 'r', 3, 3, 18, 2.5, 1.25],
    ['l', 'M10.5 21.5h.01'],
  ],
});

export const SnowCloud = /*#__PURE__*/ createIcon({
  name: 'snow-cloud',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['snow', 'cloud', 'weather', 'forecast', 'winter'],
  animation: 'float',
  colors: { a: '#e8f2f8' },
  ink: '#456272',
  shapes: [
    ['a', 'M7 15a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.2 8.1 3.5 3.5 0 0 1 17 15z'],
    ['l', 'M8 18.5h.01'],
    ['l', 'M12 18.5h.01'],
    ['l', 'M16 18.5h.01'],
    ['l', 'M10 21.3h.01'],
    ['l', 'M14 21.3h.01'],
  ],
});

export const Wind = /*#__PURE__*/ createIcon({
  name: 'wind',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['wind', 'gust', 'breeze', 'blizzard', 'cold'],
  animation: 'float',
  colors: {},
  ink: '#5b6b7a',
  shapes: [
    ['l', 'M3 8h9.5a2.5 2.5 0 1 0-2.5-2.5'],
    ['l', 'M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5'],
    ['l', 'M3 16h7.5a2.5 2.5 0 1 1-2.5 2.5'],
    ['l', 'M19 7h.01'],
    ['l', 'M15.5 20h.01'],
  ],
});

export const Thermometer = /*#__PURE__*/ createIcon({
  name: 'thermometer',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['cold', 'temperature', 'freezing', 'weather', 'degrees'],
  animation: 'pulse',
  colors: { a: '#4aa3cf', b: '#ffffff' },
  ink: '#12303f',
  shapes: [
    ['b', 'M10 14.6V5a2 2 0 0 1 4 0v9.6z'],
    ['a', 'c', 12, 17.5, 3.5],
    ['k', 'M12 17.5v-4'],
    ['l', 'M16.5 6h2'],
    ['l', 'M16.5 9h2'],
    ['l', 'M16.5 12h2'],
  ],
});

export const Igloo = /*#__PURE__*/ createIcon({
  name: 'igloo',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['ice', 'house', 'arctic', 'snow', 'shelter'],
  animation: 'pulse',
  colors: { a: '#eaf6fc', b: '#12303f' },
  ink: '#456272',
  shapes: [
    ['a', 'M3 19a9 9 0 0 1 18 0z'],
    ['b', 'M9.5 19v-3a2.5 2.5 0 0 1 5 0v3z'],
    ['k', 'M4.2 14.5h4.6'],
    ['k', 'M15.2 14.5h4.6'],
    ['k', 'M7.2 11.4h9.6'],
    ['k', 'M12 10v1.4'],
    ['k', 'M8.5 11.4v3.1'],
    ['k', 'M15.5 11.4v3.1'],
    ['k', 'M6 14.5V19'],
    ['k', 'M18 14.5V19'],
    ['l', 'M2 19h20'],
  ],
});

export const Aurora = /*#__PURE__*/ createIcon({
  name: 'aurora',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['northern lights', 'borealis', 'sky', 'night', 'polar'],
  animation: 'float',
  colors: { a: '#5fe0a8', b: '#8f7cf0', c: '#12303f' },
  ink: '#12303f',
  shapes: [
    ['a', 'M2 7c3-2.5 5.5 2.5 9 0s6.5-2.5 11 0v3.5c-4.5-2.5-7.5 0-11 0s-6-2.5-9 0z'],
    ['b', 'M2 12.5c3-2.5 5.5 2.5 9 0s6.5-2.5 11 0v2.5c-4.5-2.5-7.5 0-11 0s-6-2.5-9 0z'],
    ['c', 'M2 21l5-5.5 3.5 3.5L14 15l8 6z'],
    ['l', 'M6 3.5h.01'],
    ['l', 'M17.5 3h.01'],
  ],
});

export const SnowyHills = /*#__PURE__*/ createIcon({
  name: 'snowy-hills',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['landscape', 'snow', 'hill', 'drift', 'winter', 'scene'],
  animation: 'pulse',
  colors: { a: '#ffffff', b: '#d5e3f1', c: '#1f6b3a', d: '#ffe9a3' },
  ink: '#456272',
  shapes: [
    ['d', 'c', 17.5, 6.5, 2.2],
    ['b', 'M11 20.5c1-3.5 3.5-5.5 6-5.5s4.5 1.5 5 5.5z'],
    ['l', 'M6.5 12.5V15'],
    ['c', 'M6.5 6.5l3 6h-6z'],
    ['a', 'M2 20.5c1.5-4.5 5-7 8.5-7s6.5 2.5 8 7z'],
    ['l', 'M12 5h.01'],
    ['l', 'M13.5 9.5h.01'],
    ['l', 'M21 10.5h.01'],
    ['l', 'M2.8 9h.01'],
  ],
});

export const IceCrystal = /*#__PURE__*/ createIcon({
  name: 'ice-crystal',
  category: 'winter-weather',
  symbol: 'seasonal',
  tags: ['ice', 'crystal', 'gem', 'frozen', 'shard'],
  animation: 'twinkle',
  colors: { a: '#b8ecff' },
  ink: '#0b6e99',
  shapes: [
    ['a', 'M12 2l6 6-6 14L6 8z'],
    ['k', 'M6 8h12'],
    ['k', 'M12 2 9.5 8 12 22l2.5-14z'],
    ['l', 'M19.5 14v3'],
    ['l', 'M18 15.5h3'],
    ['l', 'M4.5 14.5v2'],
    ['l', 'M3.5 15.5h2'],
  ],
});
