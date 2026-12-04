import { createIcon } from '../create-icon';

/*
 * Religious icons: Christian (Advent and Christmas), Jewish (Hanukkah) and
 * Hindu, Jain and Sikh (Diwali) symbols.
 *
 * These are sacred symbols for real communities, so they are drawn plainly:
 * no faces on figures, no humour and no mixing of traditions within an icon.
 * See winter-weather.ts for the authoring rules shared by every icon file.
 */

export const StarOfBethlehem = /*#__PURE__*/ createIcon({
  name: 'star-of-bethlehem',
  category: 'religious',
  symbol: 'religious',
  tags: ['star', 'bethlehem', 'christmas', 'nativity', 'epiphany'],
  animation: 'twinkle',
  colors: { a: '#d4af37' },
  ink: '#8a6d1f',
  shapes: [
    ['a', 'M12 2l1 5.1 2.25-.85-.85 2.25 5.1 1-5.1 1 .85 2.25-2.25-.85L12 22l-1-10.1-2.25.85.85-2.25-5.1-1 5.1-1-.85-2.25 2.25.85z'],
  ],
});

export const Nativity = /*#__PURE__*/ createIcon({
  name: 'nativity',
  category: 'religious',
  symbol: 'religious',
  tags: ['nativity', 'manger', 'stable', 'christmas', 'creche', 'bethlehem'],
  animation: 'twinkle',
  colors: { a: '#8b5a2b', b: '#f3ead2', c: '#d4af37' },
  ink: '#5e3a1e',
  shapes: [
    ['c', 'M12 1.8l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z'],
    ['a', 'M12 8.8l9.5 4.2h-19z'],
    ['l', 'M4.5 13v8.5'],
    ['l', 'M19.5 13v8.5'],
    ['b', 'M9.8 16.9a2.2 1.9 0 0 1 4.4 0z'],
    ['b', 'M8 16.9h8l-1.2 2.4H9.2z'],
    ['l', 'M9.7 19.3l4.6 2.2'],
    ['l', 'M14.3 19.3l-4.6 2.2'],
  ],
});

export const Angel = /*#__PURE__*/ createIcon({
  name: 'angel',
  category: 'religious',
  symbol: 'religious',
  tags: ['angel', 'herald', 'wings', 'halo', 'christmas', 'messenger'],
  animation: 'float',
  colors: { a: '#ffffff', b: '#f3ead2', c: '#d4af37' },
  ink: '#8a6d3b',
  shapes: [
    ['b', 'M12.9 12C15.5 10 18.5 7.6 21.2 6.6c.5 2.4-.1 4.5-1.5 5.8.2 2.2-1.5 3.9-4.24 4.6z'],
    ['b', 'M11.1 12C8.5 10 5.5 7.6 2.8 6.6c-.5 2.4.1 4.5 1.5 5.8-.2 2.2 1.5 3.9 4.24 4.6z'],
    ['a', 'M12 10.2 17.5 21q-5.5 1.6-11 0z'],
    ['a', 'c', 12, 8.2, 2],
    ['c', 'e', 12, 3, 2.8, 1],
  ],
});

export const Cross = /*#__PURE__*/ createIcon({
  name: 'cross',
  category: 'religious',
  symbol: 'religious',
  tags: ['cross', 'christian', 'latin', 'faith', 'church'],
  animation: 'pulse',
  colors: { a: '#8a6d3b' },
  ink: '#5c4722',
  shapes: [
    ['a', 'M10 2h4v5h5v4h-5v11h-4V11H5V7h5z'],
  ],
});

export const AdventWreath = /*#__PURE__*/ createIcon({
  name: 'advent-wreath',
  category: 'religious',
  symbol: 'religious',
  tags: ['advent', 'wreath', 'candles', 'christmas', 'gaudete'],
  animation: 'flicker',
  colors: { a: '#1f6b3a', b: '#5b2a86', c: '#ffb327', d: '#e58fa6' },
  ink: '#2b2140',
  shapes: [
    ['a', 'e', 12, 17.8, 10, 3.6],
    ['k', 'e', 12, 17.8, 5.5, 1.3],
    ['b', 'M3.6 8.4H6v6.52l-2.4.93z'],
    ['b', 'M8.4 8.4h2.4v5.83l-2.4.21z'],
    ['d', 'M13.2 8.4h2.4v6.04l-2.4-.21z'],
    ['b', 'M18 8.4h2.4v7.45l-2.4-.93z'],
    ['c', 'M4.8 2.4c1 1.2 1.2 1.9 1.2 2.6a1.2 1.2 0 0 1-2.4 0c0-.7.2-1.4 1.2-2.6z'],
    ['c', 'M9.6 2.4c1 1.2 1.2 1.9 1.2 2.6a1.2 1.2 0 0 1-2.4 0c0-.7.2-1.4 1.2-2.6z'],
    ['c', 'M14.4 2.4c1 1.2 1.2 1.9 1.2 2.6a1.2 1.2 0 0 1-2.4 0c0-.7.2-1.4 1.2-2.6z'],
    ['c', 'M19.2 2.4c1 1.2 1.2 1.9 1.2 2.6a1.2 1.2 0 0 1-2.4 0c0-.7.2-1.4 1.2-2.6z'],
  ],
});

export const Church = /*#__PURE__*/ createIcon({
  name: 'church',
  category: 'religious',
  symbol: 'religious',
  tags: ['church', 'chapel', 'steeple', 'christian', 'worship', 'mass'],
  animation: 'pulse',
  colors: { a: '#f3ead2', b: '#8c2332', d: '#5e3a1e' },
  ink: '#5e3a1e',
  shapes: [
    ['l', 'M12 2v4'],
    ['l', 'M10.3 3.6h3.4'],
    ['a', 'M8.5 11.5h7v10h-1.7v-3a1.8 1.8 0 0 0-3.6 0v3H8.5z'],
    ['a', 'M3.5 16.5h5v5h-5z'],
    ['a', 'M15.5 16.5h5v5h-5z'],
    ['b', 'M12 6l4 5.5H8z'],
    ['b', 'M8.5 13.5l-6 3h6z'],
    ['b', 'M15.5 13.5l6 3h-6z'],
    ['d', 'M10.2 21.5v-3a1.8 1.8 0 0 1 3.6 0v3z'],
    ['k', 'M12 14h.01'],
    ['k', 'M6 18.6v.9'],
    ['k', 'M18 18.6v.9'],
  ],
});

export const Dove = /*#__PURE__*/ createIcon({
  name: 'dove',
  category: 'religious',
  symbol: 'religious',
  tags: ['dove', 'peace', 'olive', 'bird', 'holy spirit'],
  animation: 'float',
  colors: { a: '#ffffff', b: '#4c8c4a' },
  ink: '#5b6b7a',
  shapes: [
    ['a', 'M16.5 9.6l-2.08.86C15 13.6 12.8 17.5 9.5 17.5c-1.7 0-3-.2-4.3-.3-1.1.3-2.3 1.1-3.2 2.3v-4.8c1.1 0 2.3-.1 3.2-.3.5-.3.8-.7 1.1-1.2C5 10.2 5.2 6.4 7 3.5c2.2 1.5 3.3 4.1 3.3 7.1.4-.3.8-.6 1.06-1.11A1.9 1.9 0 0 1 14.92 8.2z'],
    ['k', 'M7.9 14c1.3.2 2.5-.4 3-1.6'],
    ['l', 'M16.2 9.8c1.8.6 3.4 2.3 4.2 4.8'],
    ['b', 'M18 10.9Q18.16 7.26 21.8 7.2 21.64 10.84 18 10.9z'],
    ['b', 'M20.4 14.6Q21.05 18.04 17.6 18.6 16.95 15.17 20.4 14.6z'],
  ],
});

export const VotiveCandle = /*#__PURE__*/ createIcon({
  name: 'votive-candle',
  category: 'religious',
  symbol: 'religious',
  tags: ['votive', 'candle', 'prayer', 'vigil', 'light', 'flame'],
  animation: 'flicker',
  colors: { a: '#c9475a', b: '#fff3cf', c: '#ffb327' },
  ink: '#6d2230',
  shapes: [
    ['a', 'M6 13h12l-1 7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20z'],
    ['b', 'r', 8.5, 10, 7, 3],
    ['l', 'M12 8.9V10'],
    ['c', 'M12 2.2c1.5 1.7 1.8 2.5 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.9.3-1.7 1.8-3.4z'],
    ['k', 'M9.3 15.6v3.1'],
  ],
});

export const Hanukkiah = /*#__PURE__*/ createIcon({
  name: 'hanukkiah',
  category: 'religious',
  symbol: 'religious',
  tags: ['hanukkah', 'menorah', 'chanukah', 'candles', 'jewish', 'lights'],
  animation: 'flicker',
  colors: { c: '#ffb327' },
  ink: '#8e9bb3',
  shapes: [
    ['l', 'M3.2 9.6v.9a8.8 8.8 0 0 0 17.6 0v-.9'],
    ['l', 'M5.4 9.6v.9a6.6 6.6 0 0 0 13.2 0v-.9'],
    ['l', 'M7.6 9.6v.9a4.4 4.4 0 0 0 8.8 0v-.9'],
    ['l', 'M9.8 9.6v.9a2.2 2.2 0 0 0 4.4 0v-.9'],
    ['l', 'M12 7v14.5'],
    ['l', 'M8 21.5h8'],
    ['c', 'M3.2 5.6V7z'],
    ['c', 'M5.4 5.6V7z'],
    ['c', 'M7.6 5.6V7z'],
    ['c', 'M9.8 5.6V7z'],
    ['c', 'M12 3v1.4z'],
    ['c', 'M14.2 5.6V7z'],
    ['c', 'M16.4 5.6V7z'],
    ['c', 'M18.6 5.6V7z'],
    ['c', 'M20.8 5.6V7z'],
  ],
});

export const Dreidel = /*#__PURE__*/ createIcon({
  name: 'dreidel',
  category: 'religious',
  symbol: 'religious',
  tags: ['dreidel', 'hanukkah', 'sevivon', 'spinning top', 'jewish', 'game'],
  animation: 'sway',
  colors: { a: '#3f7bdc', b: '#e2b93b' },
  ink: '#1d3a6e',
  shapes: [
    ['b', 'r', 10.7, 2, 2.6, 4.5, 0.8],
    ['a', 'M6.5 6.5h11V15L12 22l-5.5-7z'],
    ['k', 'M6.5 15h11'],
    ['k', 'M11.2 8.5h2.2v4.6h-2.8'],
  ],
});

export const StarOfDavid = /*#__PURE__*/ createIcon({
  name: 'star-of-david',
  category: 'religious',
  symbol: 'religious',
  tags: ['star of david', 'magen david', 'hexagram', 'jewish', 'hanukkah'],
  animation: 'pulse',
  colors: { a: '#1447a8' },
  ink: '#0d2f73',
  shapes: [
    ['a', 'M12 2.5 20.23 16.75H3.77z'],
    ['a', 'M12 21.5 3.77 7.25h16.46z'],
  ],
});

export const Diya = /*#__PURE__*/ createIcon({
  name: 'diya',
  category: 'religious',
  symbol: 'religious',
  tags: ['diya', 'diwali', 'deepavali', 'lamp', 'oil lamp', 'light'],
  animation: 'flicker',
  colors: { a: '#c0621f', b: '#f5b301', c: '#ff9d1e' },
  ink: '#6b2f0d',
  shapes: [
    ['a', 'M2.5 13h19c-3 2-4.5 7.5-11 7.5-4.5 0-7.5-3-8-7.5z'],
    ['b', 'M2.5 10.5H18l3.5 2.5h-19z'],
    ['c', 'M19 3c1.8 2 2.2 3.4 2.2 4.8a2.2 2.2 0 0 1-4.4 0c0-1.4.4-2.8 2.2-4.8z'],
    ['k', 'M6.5 16h.01'],
    ['k', 'M10.5 17h.01'],
    ['k', 'M14.5 16h.01'],
  ],
});

export const Lotus = /*#__PURE__*/ createIcon({
  name: 'lotus',
  category: 'religious',
  symbol: 'religious',
  tags: ['lotus', 'padma', 'flower', 'lakshmi', 'diwali', 'purity'],
  animation: 'pulse',
  colors: { a: '#f48fb1', b: '#f8bbd0' },
  ink: '#ad1457',
  shapes: [
    ['a', 'M18.48 12.06A7.5 7.5 0 0 1 21.6 13.2 8 8 0 0 1 13 18.4a11.84 11.84 0 0 0 1.35-2.1 9.5 9.5 0 0 0 4.13-4.24z'],
    ['a', 'M5.52 12.06A7.5 7.5 0 0 0 2.4 13.2 8 8 0 0 0 11 18.4a11.84 11.84 0 0 1-1.35-2.1 9.5 9.5 0 0 1-4.13-4.24z'],
    ['a', 'M15.5 9.5a9 9 0 0 1 3.8-3.3 9.5 9.5 0 0 1-4.95 10.1 11.84 11.84 0 0 0 1.15-6.8z'],
    ['a', 'M8.5 9.5a9 9 0 0 0-3.8-3.3 9.5 9.5 0 0 0 4.95 10.1A11.84 11.84 0 0 1 8.5 9.5z'],
    ['b', 'M12 2.5a11.84 11.84 0 0 1 0 17 11.84 11.84 0 0 1 0-17z'],
    ['l', 'M8 21h8'],
  ],
});

export const Rangoli = /*#__PURE__*/ createIcon({
  name: 'rangoli',
  category: 'religious',
  symbol: 'religious',
  tags: ['rangoli', 'kolam', 'diwali', 'pattern', 'mandala', 'floral'],
  animation: 'spin',
  colors: { a: '#f5b301', b: '#d81b60', d: '#8e24aa' },
  ink: '#5c1a5e',
  shapes: [
    ['a', 'c', 12, 12, 1.8],
    ['b', 'M12 8.4Q15 5.45 12 2.5 9 5.45 12 8.4z'],
    ['d', 'M14.55 9.45Q18.75 9.49 18.72 5.28 14.51 5.25 14.55 9.45z'],
    ['b', 'M15.6 12Q18.55 15 21.5 12 18.55 9 15.6 12z'],
    ['d', 'M14.55 14.55Q14.51 18.75 18.72 18.72 18.75 14.51 14.55 14.55z'],
    ['b', 'M12 15.6Q9 18.55 12 21.5 15 18.55 12 15.6z'],
    ['d', 'M9.45 14.55Q5.25 14.51 5.28 18.72 9.49 18.75 9.45 14.55z'],
    ['b', 'M8.4 12Q5.45 9 2.5 12 5.45 15 8.4 12z'],
    ['d', 'M9.45 9.45Q9.49 5.25 5.28 5.28 5.25 9.49 9.45 9.45z'],
    ['l', 'M15.44 3.69h.01M20.31 8.56h.01M20.31 15.44h.01M15.44 20.31h.01'],
    ['l', 'M8.56 20.31h.01M3.69 15.44h.01M3.69 8.56h.01M8.56 3.69h.01'],
  ],
});

export const DiwaliLantern = /*#__PURE__*/ createIcon({
  name: 'diwali-lantern',
  category: 'religious',
  symbol: 'religious',
  tags: ['akash kandil', 'lantern', 'diwali', 'deepavali', 'kandeel', 'light'],
  animation: 'sway',
  colors: { a: '#ff7a00', b: '#8e24aa', c: '#ffcf70' },
  ink: '#4a148c',
  shapes: [
    ['l', 'M12 2v2'],
    ['b', 'r', 8.5, 4, 7, 2],
    ['a', 'M8.5 6l-5 4.5 5 4.5z'],
    ['a', 'M15.5 6l5 4.5-5 4.5z'],
    ['c', 'r', 8.5, 6, 7, 9],
    ['b', 'r', 8.5, 15, 7, 2],
    ['k', 'M12 8.5l1.4 2-1.4 2-1.4-2z'],
    ['l', 'M9.3 17v4.2'],
    ['l', 'M12 17v5'],
    ['l', 'M14.7 17v4.2'],
  ],
});
