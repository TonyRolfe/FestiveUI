import { createIcon } from '../create-icon';

/*
 * Cultural icons. See winter-weather.ts for the authoring rules.
 *
 * Several of these are meaningful symbols for real communities, so they are
 * drawn plainly and accurately. The kinara keeps the order of the Mishumaa
 * Saba: three red candles on the viewer's left, one black candle in the
 * centre, three green candles on the right.
 */

export const Kinara = /*#__PURE__*/ createIcon({
  name: 'kinara',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['kwanzaa', 'candles', 'mishumaa saba', 'candle holder', 'seven'],
  animation: 'flicker',
  colors: { a: '#8b5a2b', b: '#c8102e', c: '#ffb327', d: '#1b8a3f', e: '#1a1a1a' },
  ink: '#5c3a1a',
  shapes: [
    ['a', 'M2 14h2.86v-1h2.85v-1h2.86v-1h2.86v1h2.86v1h2.85v1H22v2.5h-8.5v3h-3v-3H2z'],
    ['a', 'r', 7, 19.5, 10, 2, 1],
    ['b', 'M2 8.5h2.86V14H2zM4.86 7.5h2.85V13H4.86zM7.71 6.5h2.86V12H7.71z'],
    ['e', 'r', 10.57, 5.5, 2.86, 5.5],
    ['d', 'M13.43 6.5h2.86V12h-2.86zM16.29 7.5h2.85V13h-2.85zM19.14 8.5H22V14h-2.86z'],
    ['c', 'M3.43 5c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M6.29 4c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M9.14 3c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M12 2c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M14.86 3c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M17.71 4c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
    ['c', 'M20.57 5c.6.5.6 1.4 0 1.4s-.6-.9 0-1.4z'],
  ],
});

export const UnityCup = /*#__PURE__*/ createIcon({
  name: 'unity-cup',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['kwanzaa', 'kikombe cha umoja', 'chalice', 'cup', 'unity'],
  animation: 'pulse',
  colors: { a: '#8b5a2b' },
  ink: '#4a2f17',
  shapes: [
    ['a', 'M10.4 12.8c0 3.5-.9 5.2-4.4 6v2.2h12v-2.2c-3.5-.8-4.4-2.5-4.4-6z'],
    ['a', 'M5 3h14v3a7 7 0 0 1-14 0z'],
    ['k', 'M7.5 7 9 9.2 10.5 7 12 9.2 13.5 7 15 9.2 16.5 7'],
  ],
});

export const Mkeka = /*#__PURE__*/ createIcon({
  name: 'mkeka',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['kwanzaa', 'mat', 'woven', 'straw', 'tradition'],
  animation: 'pulse',
  colors: { a: '#d9b26a', b: '#c8102e', d: '#1b8a3f' },
  ink: '#6e5527',
  shapes: [
    ['a', 'M4 6h2.5v12H4zM9.5 6h5v12h-5zM17.5 6H20v12h-2.5z'],
    ['b', 'r', 6.5, 6, 3, 12],
    ['d', 'r', 14.5, 6, 3, 12],
    ['k', 'M11 9h2'],
    ['k', 'M11 12h2'],
    ['k', 'M11 15h2'],
    ['l', 'M4 7.5H2M4 10.5H2M4 13.5H2M4 16.5H2'],
    ['l', 'M20 7.5h2M20 10.5h2M20 13.5h2M20 16.5h2'],
  ],
});

export const Corn = /*#__PURE__*/ createIcon({
  name: 'corn',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['kwanzaa', 'muhindi', 'maize', 'harvest', 'ear'],
  animation: 'pulse',
  colors: { a: '#f2c230', b: '#7aa64a' },
  ink: '#5f4b0f',
  shapes: [
    ['a', 'M12 2c2 0 3.5 3 3.5 7s-1.2 8.5-3.5 8.5S8.5 13 8.5 9 10 2 12 2z'],
    ['k', 'M10 6l4 4-4 4'],
    ['k', 'M14 6l-4 4 4 4'],
    ['b', 'M12 21.5c-4.5-.5-8-4.5-8.5-11 1.5 4 4.5 6.5 8.5 7.3z'],
    ['b', 'M12 21.5c4.5-.5 8-4.5 8.5-11-1.5 4-4.5 6.5-8.5 7.3z'],
  ],
});

export const FruitBasket = /*#__PURE__*/ createIcon({
  name: 'fruit-basket',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['kwanzaa', 'mazao', 'harvest', 'fruit', 'bowl', 'crops'],
  animation: 'pulse',
  colors: { a: '#b07a3b', b: '#e23a50', d: '#f39c12', e: '#4c8c4a' },
  ink: '#5a3d1c',
  shapes: [
    ['d', 'c', 9, 6.3, 3],
    ['b', 'c', 15, 6.3, 3],
    ['b', 'M3.4 13a3 3 0 1 1 5.2 0z'],
    ['e', 'M9.4 13a3 3 0 1 1 5.2 0z'],
    ['d', 'M15.4 13a3 3 0 1 1 5.2 0z'],
    ['a', 'M2.5 13h19c0 4.5-3 8-7 8h-5c-4 0-7-3.5-7-8z'],
    ['k', 'M5.5 17h13'],
  ],
});

export const Gelt = /*#__PURE__*/ createIcon({
  name: 'gelt',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['hanukkah', 'coins', 'chocolate', 'gold', 'dreidel game'],
  animation: 'twinkle',
  colors: { a: '#e2b93b', b: '#c79a1b' },
  ink: '#8a6510',
  shapes: [
    ['b', 'M9.52 10.5H4a1.5 1.5 0 0 0 0 3h4.52a6.5 6.5 0 0 1 1-3z'],
    ['b', 'M8.52 13.5H4a1.5 1.5 0 0 0 0 3h5a6.5 6.5 0 0 1-.48-3z'],
    ['b', 'M9 16.5H4a1.5 1.5 0 0 0 0 3h7.54A6.5 6.5 0 0 1 9 16.5z'],
    ['a', 'c', 15, 14, 6.5],
    ['k', 'c', 15, 14, 4.2],
    ['l', 'M5.5 3v5M3 5.5h5'],
    ['l', 'M20.5 4.5h.01'],
  ],
});

export const PaperLantern = /*#__PURE__*/ createIcon({
  name: 'paper-lantern',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['farol', 'velitas', 'colombia', 'lantern', 'light'],
  animation: 'flicker',
  colors: { a: '#e63946', c: '#ffd27a' },
  ink: '#7a1b24',
  shapes: [
    ['l', 'M9 6.5a3 3 0 0 1 6 0'],
    ['a', 'M8 6.5h8l3.5 7.25L16 21H8l-3.5-7.25zM12 10.35l-2.6 3.4 2.6 3.4 2.6-3.4z'],
    ['c', 'M12 10.35l2.6 3.4-2.6 3.4-2.6-3.4z'],
    ['l', 'M3 21h18'],
  ],
});

export const Velita = /*#__PURE__*/ createIcon({
  name: 'velita',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['velitas', 'candles', 'colombia', 'little candles', 'light'],
  animation: 'flicker',
  colors: { a: '#ffb627', b: '#f4f1de', c: '#ffa826', d: '#f4f1de' },
  ink: '#7a5a1e',
  shapes: [
    ['d', 'M3 21a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2z'],
    ['d', 'M13 21a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2z'],
    ['a', 'r', 5, 9.2, 4, 9.8, 0.5],
    ['b', 'r', 15, 14.2, 4, 4.8, 0.5],
    ['c', 'M7 2.5c1.4 1.5 1.8 2.3 1.8 2.9a1.8 1.8 0 0 1-3.6 0c0-.6.4-1.4 1.8-2.9z'],
    ['c', 'M17 7.5c1.4 1.5 1.8 2.3 1.8 2.9a1.8 1.8 0 0 1-3.6 0c0-.6.4-1.4 1.8-2.9z'],
  ],
});

export const Nutcracker = /*#__PURE__*/ createIcon({
  name: 'nutcracker',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['toy soldier', 'ballet', 'christmas', 'wooden', 'ornament'],
  animation: 'bounce',
  colors: { a: '#c8102e', b: '#f1c7a5', d: '#e2b93b', e: '#1a1a1a' },
  ink: '#2b2118',
  shapes: [
    ['e', 'r', 8.5, 2, 7, 4, 0.5],
    ['d', 'r', 8.5, 6, 7, 2.5],
    ['b', 'r', 8.5, 8.5, 7, 5.5],
    ['b', 'r', 9.5, 14, 5, 3],
    ['a', 'r', 6.5, 17, 11, 4.5],
    ['d', 'M2.5 21.5V19a2 2 0 0 1 2-2h2v4.5z'],
    ['d', 'M21.5 21.5V19a2 2 0 0 0-2-2h-2v4.5z'],
    ['k', 'M10.5 10.4h.01'],
    ['k', 'M13.5 10.4h.01'],
    ['k', 'M9.7 12.2c.6.9 1.7.9 2.3 0 .6.9 1.7.9 2.3 0'],
    ['k', 'M12 19.4h.01'],
  ],
});

export const YuleLog = /*#__PURE__*/ createIcon({
  name: 'yule-log',
  category: 'cultural',
  symbol: 'seasonal',
  tags: ['log', 'yule', 'holly', 'hearth', 'winter solstice'],
  animation: 'pulse',
  colors: { a: '#8b5a2b', b: '#e3c79a', d: '#1f6b3a', e: '#c8102e' },
  ink: '#4a2f17',
  shapes: [
    ['a', 'M17.5 10.5h-11a4 5 0 0 0 0 10h11a4 5 0 0 1 0-10z'],
    ['b', 'e', 17.5, 15.5, 4, 5],
    ['k', 'e', 17.5, 15.5, 2, 2.9],
    ['k', 'M17.5 15.5h.01'],
    ['k', 'M7 13.5h3.5'],
    ['k', 'M9.5 17.5h3'],
    ['d', 'M10 8.6Q5.89 10.19 4 6.2 8.11 4.61 10 8.6z'],
    ['d', 'M10 8.6q4.11 1.59 6-2.4-4.11-1.59-6 2.4z'],
    ['e', 'c', 8.6, 4.2, 1.3],
    ['e', 'c', 11.4, 4.2, 1.3],
  ],
});

export const Drum = /*#__PURE__*/ createIcon({
  name: 'drum',
  category: 'cultural',
  symbol: 'cultural',
  tags: ['djembe', 'kwanzaa', 'music', 'rhythm', 'percussion'],
  animation: 'bounce',
  colors: { a: '#8b5a2b', b: '#f3ead2' },
  ink: '#4a2f17',
  shapes: [
    ['a', 'M4 4.6a8 2.6 0 0 0 16 0c0 5.5-6 5.9-6 10.4 0 2.5 2.5 4 2.5 6.5h-9c0-2.5 2.5-4 2.5-6.5 0-4.5-6-4.9-6-10.4z'],
    ['b', 'e', 12, 4.6, 8, 2.6],
    ['k', 'M7.5 9.2l2.25 2.8L12 9.2l2.25 2.8 2.25-2.8'],
    ['k', 'M10 15h4'],
  ],
});

export const CandleLantern = /*#__PURE__*/ createIcon({
  name: 'candle-lantern',
  category: 'cultural',
  symbol: 'seasonal',
  tags: ['lantern', 'candle', 'light', 'glow', 'winter'],
  animation: 'flicker',
  colors: { a: '#34495e', b: '#fff3cf', c: '#ffb327', d: '#f4f1de' },
  ink: '#22303d',
  shapes: [
    ['l', 'c', 12, 3.8, 1.7],
    ['a', 'M6.5 8.5l2.5-3h6l2.5 3z'],
    ['b', 'r', 7.5, 8.5, 9, 11],
    ['a', 'r', 6.5, 19.5, 11, 2, 0.5],
    ['d', 'r', 10.5, 15.5, 3, 4],
    ['c', 'M12 10.3c1 1.1 1.3 1.7 1.3 2.2a1.3 1.3 0 0 1-2.6 0c0-.5.3-1.1 1.3-2.2z'],
  ],
});
