import { createIcon } from '../create-icon';

/*
 * Food and beverage icons. See winter-weather.ts for the authoring rules.
 */

export const GingerbreadMan = /*#__PURE__*/ createIcon({
  name: 'gingerbread-man',
  category: 'food',
  symbol: 'commercial',
  tags: ['gingerbread', 'cookie', 'man', 'biscuit', 'christmas'],
  animation: 'bounce',
  colors: { a: '#b5733c' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M9.5 7.2c0-2 1.1-3.6 2.5-3.6s2.5 1.6 2.5 3.6c0 .6-.1 1.1-.3 1.6h1.8c1.2 0 1.8 1.4.9 2.2l-2.2 1.9.9 5.4c.2 1.1-.7 2-1.7 2h-.4c-.8 0-1.4-.5-1.6-1.2L11 15.2l-1.4 3.3c-.2.7-.8 1.2-1.6 1.2h-.4c-1 0-1.9-.9-1.7-2l.9-5.4-2.2-1.9c-.9-.8-.3-2.2.9-2.2h1.8c-.2-.5-.3-1-.3-1.6z'],
    ['k', 'M8.5 10.8h1.8'],
    ['k', 'M13.7 10.8h1.8'],
    ['k', 'M8.8 18.2h1.6'],
    ['k', 'M13.6 18.2h1.6'],
    ['l', 'M10.4 6.5h.01'],
    ['l', 'M13.6 6.5h.01'],
    ['l', 'M10.5 7.8c.5.4 1 .6 1.5.6s1-.2 1.5-.6'],
    ['l', 'M12 10.5h.01'],
    ['l', 'M12 12.5h.01'],
  ],
});

export const GingerbreadHouse = /*#__PURE__*/ createIcon({
  name: 'gingerbread-house',
  category: 'food',
  symbol: 'commercial',
  tags: ['gingerbread', 'house', 'cookie', 'candy', 'christmas'],
  animation: 'pulse',
  colors: { a: '#b5733c', b: '#ffffff', d: '#c81e3a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M4.5 12.5h15v8.2c0 .7-.5 1.2-1.2 1.2H5.7c-.7 0-1.2-.5-1.2-1.2z'],
    ['b', 'M3.2 12.8 12 4.2l8.8 8.6z'],
    ['k', 'M4.5 12.5c1.2-1 2.4-.4 3.5-1.2 1.1.8 2.3.2 3.5 1 1.2-1 2.4-.4 3.5-1.2 1.1.8 2.3.2 3.5 1'],
    ['d', 'M10.2 15.5h3.6v5.2h-3.6z'],
    ['b', 'c', 7.2, 15.8, 1.3],
    ['l', 'M16.5 16.2h.01'],
    ['l', 'M18 18h.01'],
  ],
});

export const CandyCane = /*#__PURE__*/ createIcon({
  name: 'candy-cane',
  category: 'food',
  symbol: 'commercial',
  tags: ['candy', 'cane', 'peppermint', 'stripe', 'christmas'],
  animation: 'sway',
  colors: { a: '#ffffff' },
  ink: '#c81e3a',
  shapes: [
    ['a', 'M9.5 21.5c-1.2 0-2.2-1-2.2-2.2V10.5c0-3.6 2.6-6.5 6.2-6.5 2.8 0 5 1.8 5 4.5 0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-.6-.6-1.1-1.4-1.1-1.6 0-2.8 1.4-2.8 3.1v8.8c0 1.2-1 2.2-2.2 2.2z'],
    ['k', 'M14.8 5.8l1.6 1.6'],
    ['k', 'M12.5 5.2l.4 2.2'],
    ['k', 'M10.2 7.5l1.8 1.2'],
    ['k', 'M9.2 11.2h2.4'],
    ['k', 'M9.2 14.5h2.4'],
    ['k', 'M9.2 17.8h2.4'],
  ],
});

export const Peppermint = /*#__PURE__*/ createIcon({
  name: 'peppermint',
  category: 'food',
  symbol: 'commercial',
  tags: ['peppermint', 'candy', 'mint', 'swirl', 'sweet'],
  animation: 'spin',
  colors: { a: '#ffffff', b: '#f3cdd2' },
  ink: '#c81e3a',
  shapes: [
    ['a', 'c', 12, 12, 6.5],
    ['b', 'M2.5 10.5c.8-1.4 2-2.2 3.5-2.2.6 0 1 .6.7 1.1L5.5 12l1.2 2.6c.3.5-.1 1.1-.7 1.1-1.5 0-2.7-.8-3.5-2.2z'],
    ['b', 'M21.5 10.5c-.8-1.4-2-2.2-3.5-2.2-.6 0-1 .6-.7 1.1L18.5 12l-1.2 2.6c-.3.5.1 1.1.7 1.1 1.5 0 2.7-.8 3.5-2.2z'],
    ['k', 'M12 5.5c2 2 3.2 4.2 3.2 6.5S14 16.5 12 18.5'],
    ['k', 'M12 5.5C10 7.5 8.8 9.7 8.8 12S10 16.5 12 18.5'],
    ['k', 'M5.5 12h13'],
  ],
});

export const HotCocoa = /*#__PURE__*/ createIcon({
  name: 'hot-cocoa',
  category: 'food',
  symbol: 'seasonal',
  tags: ['cocoa', 'hot', 'chocolate', 'mug', 'marshmallow'],
  animation: 'float',
  colors: { a: '#c81e3a', b: '#ffffff' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M5.5 9.5h10.5v8.2c0 1.4-1.1 2.5-2.5 2.5H8c-1.4 0-2.5-1.1-2.5-2.5z'],
    ['l', 'M16 11.5h2.2c1.4 0 2.5 1.1 2.5 2.5S19.6 16.5 18.2 16.5H16'],
    ['b', 'r', 7.2, 7.8, 2.2, 2.2, 0.5],
    ['b', 'r', 10.2, 7.5, 2.2, 2.2, 0.5],
    ['b', 'r', 9, 6.2, 2, 2, 0.5],
    ['l', 'M8.5 4.5c.4.8.4 1.5 0 2.2'],
    ['l', 'M11.5 3.8c.4.8.4 1.5 0 2.2'],
    ['l', 'M14 4.8c.4.8.4 1.5 0 2.2'],
  ],
});

export const Cookie = /*#__PURE__*/ createIcon({
  name: 'cookie',
  category: 'food',
  symbol: 'seasonal',
  tags: ['cookie', 'biscuit', 'chocolate', 'chip', 'bake'],
  animation: 'pulse',
  colors: { a: '#d9a35c', b: '#5e3a1e' },
  ink: '#8a5a2b',
  shapes: [
    ['a', 'M12 3.5c4.6 0 8.2 3.4 8.2 7.8 0 1.4-.4 2.7-1 3.8-.8-.4-1.7-.2-2.2.5-.6.8-1.6 1.1-2.5.7-.7 1.4-2.1 2.3-3.7 2.3-3.8 0-6.8-3.5-6.8-7.5S8.2 3.5 12 3.5z'],
    ['b', 'c', 9, 9, 0.9],
    ['b', 'c', 14.5, 8.2, 0.8],
    ['b', 'c', 12.2, 12.5, 1],
    ['b', 'c', 8.5, 13.5, 0.7],
    ['b', 'c', 15.5, 13, 0.8],
  ],
});

export const Sufganiyah = /*#__PURE__*/ createIcon({
  name: 'sufganiyah',
  category: 'food',
  symbol: 'cultural',
  tags: ['sufganiyah', 'doughnut', 'jelly', 'hanukkah', 'pastry'],
  animation: 'pulse',
  colors: { a: '#d9a35c', b: '#c81e3a' },
  ink: '#8a5a2b',
  shapes: [
    ['a', 'e', 12, 13.5, 8, 5.5],
    ['b', 'e', 12, 8.5, 2.4, 1.6],
    ['l', 'M8.5 10.5h.01'],
    ['l', 'M15.5 11h.01'],
    ['l', 'M11 9.2h.01'],
    ['l', 'M14 9.8h.01'],
  ],
});

export const Latkes = /*#__PURE__*/ createIcon({
  name: 'latkes',
  category: 'food',
  symbol: 'cultural',
  tags: ['latkes', 'potato', 'pancake', 'hanukkah', 'fried'],
  animation: 'pulse',
  colors: { a: '#d9a35c', b: '#ffffff', d: '#e8eef8' },
  ink: '#8a5a2b',
  shapes: [
    ['d', 'e', 12, 19.5, 8.5, 2.2],
    ['a', 'M5.5 15.5c1.5-2.5 4-3.5 6.5-3.5s5 1 6.5 3.5c.4.7-.1 1.6-.9 1.6H6.4c-.8 0-1.3-.9-.9-1.6z'],
    ['a', 'M6 12c1.4-2.2 3.6-3.2 6-3.2s4.6 1 6 3.2c.4.6-.1 1.4-.8 1.4H6.8c-.7 0-1.2-.8-.8-1.4z'],
    ['a', 'M6.5 8.5c1.2-2 3.2-2.8 5.5-2.8s4.3.8 5.5 2.8c.3.6-.1 1.3-.8 1.3H7.3c-.7 0-1.1-.7-.8-1.3z'],
    ['b', 'c', 12, 6.8, 1.3],
  ],
});

export const Mithai = /*#__PURE__*/ createIcon({
  name: 'mithai',
  category: 'food',
  symbol: 'cultural',
  tags: ['mithai', 'sweets', 'ladoo', 'diwali', 'dessert'],
  animation: 'pulse',
  colors: { a: '#f5b301', b: '#f3ead2', d: '#c0c9d8' },
  ink: '#8a6a1a',
  shapes: [
    ['d', 'e', 12, 19.2, 8.2, 2.2],
    ['a', 'c', 9.5, 14.5, 2.6],
    ['a', 'c', 14.5, 14.5, 2.6],
    ['a', 'c', 12, 10.5, 2.6],
    ['b', 'M16.5 9.5l2.8 2.8-2.8 2.8-2.8-2.8z'],
  ],
});

export const Bunuelo = /*#__PURE__*/ createIcon({
  name: 'bunuelo',
  category: 'food',
  symbol: 'cultural',
  tags: ['bunuelo', 'fritter', 'colombian', 'fried', 'sweet'],
  animation: 'pulse',
  colors: { a: '#d99a2b', b: '#143a7b' },
  ink: '#5e3a1e',
  shapes: [
    ['b', 'e', 12, 18.5, 8, 3.2],
    ['a', 'c', 9.2, 14.5, 3],
    ['a', 'c', 14.8, 14.5, 3],
    ['a', 'c', 12, 10.2, 3.2],
  ],
});

export const Champagne = /*#__PURE__*/ createIcon({
  name: 'champagne',
  category: 'food',
  symbol: 'commercial',
  tags: ['champagne', 'bottle', 'celebrate', 'new year', 'sparkling'],
  animation: 'pop',
  colors: { a: '#1f5135', b: '#e2b93b' },
  ink: '#0f2d1e',
  shapes: [
    ['a', 'M9.5 8.5h5v10.5c0 1.2-.9 2.1-2.1 2.1h-.8c-1.2 0-2.1-.9-2.1-2.1z'],
    ['a', 'M10.5 5.5h3v3h-3z'],
    ['b', 'M10.2 3.8h3.6c.4 0 .7.3.7.7v1.5h-5V4.5c0-.4.3-.7.7-.7z'],
    ['b', 'r', 14.5, 2.5, 1.6, 2.4, 0.4],
    ['l', 'M16.5 3.2l2.2-1.2'],
    ['l', 'M18.2 4.5h.01'],
    ['l', 'M19.5 2.8h.01'],
  ],
});

export const ToastGlasses = /*#__PURE__*/ createIcon({
  name: 'toast-glasses',
  category: 'food',
  symbol: 'commercial',
  tags: ['toast', 'glasses', 'champagne', 'cheers', 'celebrate'],
  animation: 'pop',
  colors: { a: '#f6e7b4' },
  ink: '#8a6a1a',
  shapes: [
    ['a', 'M5.5 4.5h5.5l-1.2 7.5c-.3 1.6-1.6 2.8-3.2 2.8h-.1c-1.4 0-2.5-1-2.8-2.4z'],
    ['a', 'M13 4.5h5.5l-1.2 7.5c-.3 1.6-1.6 2.8-3.2 2.8h-.1c-1.4 0-2.5-1-2.8-2.4z'],
    ['l', 'M8.2 14.8v5.2'],
    ['l', 'M15.8 14.8v5.2'],
    ['l', 'M6.5 20.5h3.4'],
    ['l', 'M14.1 20.5h3.4'],
    ['l', 'M11.5 5.5l1 1'],
    ['l', 'M12.5 3.5h.01'],
  ],
});

export const Pie = /*#__PURE__*/ createIcon({
  name: 'pie',
  category: 'food',
  symbol: 'seasonal',
  tags: ['pie', 'dessert', 'bake', 'crust', 'pastry'],
  animation: 'float',
  colors: { a: '#d9a35c', b: '#c81e3a' },
  ink: '#8a5a2b',
  shapes: [
    ['b', 'M4.5 14.5h15v4.2c0 1.2-1 2.2-2.2 2.2H6.7c-1.2 0-2.2-1-2.2-2.2z'],
    ['a', 'M5 14.5c1-4.5 3.6-7.5 7-7.5s6 3 7 7.5z'],
    ['k', 'M5.5 14.5c1.2-1 2.4-.4 3.5-1.2 1.1.8 2.3.2 3.5 1 1.2-1 2.4-.4 3.5-1.2 1.1.8 2.3.2 3.5 1'],
    ['k', 'M9.5 10.5v2.5'],
    ['k', 'M12 9.5v3'],
    ['k', 'M14.5 10.5v2.5'],
    ['l', 'M10.5 5.5c.5.8.5 1.5 0 2.2'],
    ['l', 'M13.5 4.8c.5.8.5 1.5 0 2.2'],
  ],
});

export const Lollipop = /*#__PURE__*/ createIcon({
  name: 'lollipop',
  category: 'food',
  symbol: 'commercial',
  tags: ['lollipop', 'candy', 'sweet', 'swirl', 'stick'],
  animation: 'sway',
  colors: { a: '#e23a50', b: '#2a9d8f' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'c', 12, 9, 6.2],
    ['k', 'M12 2.8c2.2 1.8 3.5 3.8 3.5 6.2S14.2 15.2 12 17'],
    ['k', 'M12 2.8C9.8 4.6 8.5 6.6 8.5 9S9.8 15.2 12 17'],
    ['l', 'M12 15.2v6.5'],
    ['b', 'M10.5 15.5c0-.8.7-1.4 1.5-1.4s1.5.6 1.5 1.4c0 1.2-1.5 2.2-1.5 2.2S10.5 16.7 10.5 15.5z'],
  ],
});
