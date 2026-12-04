import { createIcon } from '../create-icon';

/*
 * Seasonal nature and winter-clothing icons. See winter-weather.ts for the authoring rules.
 */

export const EvergreenTree = /*#__PURE__*/ createIcon({
  name: 'evergreen-tree',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['tree', 'pine', 'fir', 'evergreen', 'forest'],
  animation: 'sway',
  colors: { a: '#1f6b3a', b: '#8b5a2b' },
  ink: '#124526',
  shapes: [
    ['a', 'M12 2.5 18.5 9.5H5.5z'],
    ['a', 'M12 6.5 19.5 14H4.5z'],
    ['a', 'M12 11 20.5 19.5H3.5z'],
    ['b', 'M10.6 19h2.8v3.2h-2.8z'],
  ],
});

export const EvergreenBranch = /*#__PURE__*/ createIcon({
  name: 'evergreen-branch',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['branch', 'pine', 'bough', 'needles', 'sprig'],
  animation: 'sway',
  colors: {},
  ink: '#1f6b3a',
  shapes: [
    ['l', 'M3.5 18.5c3-2.5 6.5-4.5 10-6.5 3-1.7 5.5-4 7-7'],
    ['l', 'M8.5 16.2l-2.2-1.6'],
    ['l', 'M8.5 16.2l-1.4 2.2'],
    ['l', 'M12.2 13.5l-2.4-1.4'],
    ['l', 'M12.2 13.5l-1.2 2.4'],
    ['l', 'M15.5 10.8l-2.2-1.6'],
    ['l', 'M15.5 10.8l-1 2.2'],
    ['l', 'M18.2 7.5l-1.8-1.4'],
    ['l', 'M18.2 7.5l-.8 1.8'],
  ],
});

export const PineCone = /*#__PURE__*/ createIcon({
  name: 'pine-cone',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['pine', 'cone', 'seed', 'forest', 'brown'],
  animation: 'pulse',
  colors: { a: '#8b5a2b' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M12 4.5c3.5 0 5.8 3.2 5.8 7.2 0 4.4-2.4 8.8-5.8 8.8S6.2 16.1 6.2 11.7C6.2 7.7 8.5 4.5 12 4.5z'],
    ['k', 'M8.2 9.5c1.2-.8 2.6-1.2 3.8-1.2s2.6.4 3.8 1.2'],
    ['k', 'M7.5 13c1.4-.9 3-1.4 4.5-1.4s3.1.5 4.5 1.4'],
    ['k', 'M8 16.5c1.2-.7 2.6-1.1 4-1.1s2.8.4 4 1.1'],
    ['l', 'M12 4.5V2.8'],
  ],
});

export const Holly = /*#__PURE__*/ createIcon({
  name: 'holly',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['holly', 'berries', 'leaves', 'christmas', 'plant'],
  animation: 'pulse',
  colors: { a: '#1f6b3a', b: '#c8102e' },
  ink: '#124526',
  shapes: [
    ['a', 'M4.5 8.5c1.5-3 4-4.5 6.2-3.2 1 1.8.8 3.6-.4 5.2-2.2 1-4.4.4-5.8-2z'],
    ['a', 'M19.5 8.5c-1.5-3-4-4.5-6.2-3.2-1 1.8-.8 3.6.4 5.2 2.2 1 4.4.4 5.8-2z'],
    ['k', 'M7.2 6.2l1.4 1.8'],
    ['k', 'M6.5 10.5l2-.2'],
    ['k', 'M16.8 6.2l-1.4 1.8'],
    ['k', 'M17.5 10.5l-2-.2'],
    ['b', 'c', 10.2, 14.5, 1.5],
    ['b', 'c', 13.8, 14.5, 1.5],
    ['b', 'c', 12, 17.2, 1.5],
  ],
});

export const Mistletoe = /*#__PURE__*/ createIcon({
  name: 'mistletoe',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['mistletoe', 'berries', 'kiss', 'hanging', 'sprig'],
  animation: 'sway',
  colors: { a: '#4c8c4a', b: '#ffffff' },
  ink: '#2d5a2c',
  shapes: [
    ['l', 'M12 2.5v6'],
    ['a', 'e', 8.2, 11.5, 3.2, 2.4],
    ['a', 'e', 15.8, 11.5, 3.2, 2.4],
    ['a', 'e', 9.5, 16.2, 2.6, 2],
    ['a', 'e', 14.5, 16.2, 2.6, 2],
    ['b', 'c', 11, 13.8, 0.9],
    ['b', 'c', 13, 13.8, 0.9],
    ['b', 'c', 12, 15.5, 0.9],
    ['l', 'M10.5 2.8c.5.6 1 .9 1.5.9s1-.3 1.5-.9'],
  ],
});

export const CrescentMoon = /*#__PURE__*/ createIcon({
  name: 'crescent-moon',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['moon', 'crescent', 'night', 'sky', 'stars'],
  animation: 'twinkle',
  colors: { a: '#f2c462', b: '#fff6dc' },
  ink: '#8a6a1a',
  shapes: [
    ['a', 'M14.5 3.5A8.5 8.5 0 1 0 14.5 20.5 7 7 0 1 1 14.5 3.5z'],
    ['b', 'M18.5 5.2l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z'],
    ['b', 'M19.8 14.5l.5 1.1 1.2.1-.9.8.2 1.2-1-.6-1 .6.2-1.2-.9-.8 1.2-.1z'],
  ],
});

export const SunSolstice = /*#__PURE__*/ createIcon({
  name: 'sun-solstice',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['sun', 'solstice', 'horizon', 'winter', 'light'],
  animation: 'pulse',
  colors: { c: '#f2c462' },
  ink: '#8a6a1a',
  shapes: [
    ['c', 'M5.5 14.5a6.5 6.5 0 0 1 13 0z'],
    ['l', 'M2.5 14.5h19'],
    ['l', 'M4.5 17.5h15'],
    ['l', 'M12 4.5v3'],
    ['l', 'M5.5 7.5l2.1 2.1'],
    ['l', 'M18.5 7.5l-2.1 2.1'],
    ['l', 'M3.5 12.5h2.5'],
    ['l', 'M18 12.5h2.5'],
  ],
});

export const ShootingStar = /*#__PURE__*/ createIcon({
  name: 'shooting-star',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['star', 'shooting', 'meteor', 'wish', 'sky'],
  animation: 'twinkle',
  colors: { a: '#f2c462' },
  ink: '#8a6a1a',
  shapes: [
    ['a', 'M17.5 3.5l1.3 2.8 3.1.4-2.3 2.2.6 3.1-2.7-1.5-2.7 1.5.6-3.1-2.3-2.2 3.1-.4z'],
    ['l', 'M14.5 11.5 4.5 20.5'],
    ['l', 'M13.2 13.8 6.5 19.8'],
    ['l', 'M15.8 13.2 9.5 20'],
  ],
});

export const Mountain = /*#__PURE__*/ createIcon({
  name: 'mountain',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['mountain', 'peak', 'snow', 'landscape', 'hills'],
  animation: 'pulse',
  colors: { a: '#5b6b7a', b: '#ffffff' },
  ink: '#34495e',
  shapes: [
    ['a', 'M2.5 19.5 9.5 6.5 16.5 19.5z'],
    ['a', 'M9.5 19.5 15.5 8.5 21.5 19.5z'],
    ['b', 'M7.8 10.2 9.5 6.5l1.7 3.7-1.1-.5z'],
    ['b', 'M14.2 11.2 15.5 8.5l1.5 3.2-1-.4z'],
  ],
});

export const Cabin = /*#__PURE__*/ createIcon({
  name: 'cabin',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['cabin', 'lodge', 'house', 'log', 'winter'],
  animation: 'pulse',
  colors: { a: '#a8642a', b: '#ffffff', c: '#ffd27a', d: '#5e3a1e' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M4.5 12.5h15v8.2c0 .7-.5 1.2-1.2 1.2H5.7c-.7 0-1.2-.5-1.2-1.2z'],
    ['b', 'M3.2 12.8 12 4.5l8.8 8.3z'],
    ['a', 'M16.2 5.5h2.2v4h-2.2z'],
    ['d', 'M10.2 15.5h3.6v5.2h-3.6z'],
    ['c', 'r', 6.2, 15.2, 2.4, 2.4, 0.3],
    ['k', 'M4.5 15h15'],
    ['k', 'M4.5 17.5h15'],
  ],
});

export const Mittens = /*#__PURE__*/ createIcon({
  name: 'mittens',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['mittens', 'gloves', 'warm', 'winter', 'hands'],
  animation: 'sway',
  colors: { a: '#c81e3a', b: '#ffffff' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M4.5 8.5c0-2.4 1.8-4.2 4-4.2s4 1.8 4 4.2v7.2c0 1.2-.9 2.1-2.1 2.1H6.6c-1.2 0-2.1-.9-2.1-2.1z'],
    ['a', 'M11.5 10.2c1.2-1.4 2.8-1.6 3.6-.6.5.6.4 1.4-.2 1.9l-2.4 2.1z'],
    ['b', 'M4.5 17.2h8c.5 0 .9.4.9.9v1.5H3.6v-1.5c0-.5.4-.9.9-.9z'],
    ['a', 'M13.2 8.5c0-2.4 1.8-4.2 4-4.2s4 1.8 4 4.2v7.2c0 1.2-.9 2.1-2.1 2.1h-3.8c-1.2 0-2.1-.9-2.1-2.1z'],
    ['b', 'M13.2 17.2h8c.5 0 .9.4.9.9v1.5h-9.8v-1.5c0-.5.4-.9.9-.9z'],
  ],
});

export const Scarf = /*#__PURE__*/ createIcon({
  name: 'scarf',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['scarf', 'knit', 'warm', 'winter', 'neck'],
  animation: 'sway',
  colors: { a: '#1f7a45', b: '#ffffff' },
  ink: '#0f3d24',
  shapes: [
    ['a', 'M6.5 6.5c0-2.2 2.4-4 5.5-4s5.5 1.8 5.5 4c0 1.4-1 2.6-2.5 3.2v2.1c1.8.6 3 1.9 3 3.5 0 2.2-2.4 3.8-5.5 3.8H9c.8-1.2 1.2-2.6 1.2-4.1 0-1.6-.6-3-1.6-4.1C7.4 9.4 6.5 8 6.5 6.5z'],
    ['a', 'M9 14.5c0 2.4-.6 4.6-1.6 6.5-.3.5-1 .4-1.2-.2L5.5 18c1.2-1.2 1.8-2.4 1.8-3.5z'],
    ['a', 'M12.5 14.5c0 2.6.5 5 1.4 7 .2.5.9.5 1.1 0l.9-2.2c-.8-1.4-1.2-3-1.2-4.8z'],
    ['k', 'M8.5 6.5h7'],
    ['k', 'M9.5 9.2h5'],
    ['l', 'M5.2 20.5h.8'],
    ['l', 'M6.5 21.5h.8'],
    ['l', 'M14.2 21.2h.8'],
    ['l', 'M15.5 20.2h.8'],
  ],
});

export const Beanie = /*#__PURE__*/ createIcon({
  name: 'beanie',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['beanie', 'hat', 'knit', 'winter', 'pompom'],
  animation: 'bounce',
  colors: { a: '#3f7bdc', b: '#ffffff' },
  ink: '#1a3f7a',
  shapes: [
    ['a', 'M5.5 12.5c0-4.2 2.8-7.5 6.5-7.5s6.5 3.3 6.5 7.5v2.8H5.5z'],
    ['b', 'M4.5 14.8h15c.6 0 1 .4 1 1v2.2c0 .6-.4 1-1 1h-15c-.6 0-1-.4-1-1v-2.2c0-.6.4-1 1-1z'],
    ['b', 'c', 12, 3.8, 1.7],
    ['k', 'M5.5 16.2v1.5'],
    ['k', 'M8.5 16.2v1.5'],
    ['k', 'M12 16.2v1.5'],
    ['k', 'M15.5 16.2v1.5'],
    ['k', 'M18.5 16.2v1.5'],
  ],
});

export const IceSkate = /*#__PURE__*/ createIcon({
  name: 'ice-skate',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['skate', 'ice', 'boot', 'blade', 'winter'],
  animation: 'float',
  colors: { a: '#ffffff' },
  ink: '#34495e',
  shapes: [
    ['a', 'M7.5 4.5h7.2c1.2 0 2.2 1 2.2 2.2v5.6c0 .9-.7 1.6-1.6 1.6H9.8L6.5 17c-.5.5-1.3.2-1.3-.5V6.7c0-1.2 1-2.2 2.3-2.2z'],
    ['k', 'M9.5 7.5h5'],
    ['k', 'M9.5 10h5'],
    ['l', 'M5.5 18.5h13.5c.8 0 1.5.4 1.5 1.2'],
    ['l', 'M8.5 13.9v4.6'],
    ['l', 'M14.5 13.9v4.6'],
  ],
});

export const Sled = /*#__PURE__*/ createIcon({
  name: 'sled',
  category: 'seasonal',
  symbol: 'seasonal',
  tags: ['sled', 'sledge', 'toboggan', 'winter', 'ride'],
  animation: 'float',
  colors: { a: '#a8642a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M5.5 9.5h13.5c.8 0 1.4.6 1.4 1.4v2.2c0 .8-.6 1.4-1.4 1.4H5.5c-.8 0-1.4-.6-1.4-1.4v-2.2c0-.8.6-1.4 1.4-1.4z'],
    ['k', 'M9 9.5v5'],
    ['k', 'M13.5 9.5v5'],
    ['l', 'M4.5 18.5c0-2.2 1.4-3.2 3.2-3.2h11.8c1.6 0 2.8 1 2.8 2.6'],
    ['l', 'M8.2 14.5v3.5'],
    ['l', 'M16.5 14.5v3.5'],
    ['l', 'M5.5 9.5 3.5 6.5'],
  ],
});
