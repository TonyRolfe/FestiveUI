import { createIcon } from '../create-icon';

/*
 * Celebration icons. See winter-weather.ts for the authoring rules.
 */

export const Fireworks = /*#__PURE__*/ createIcon({
  name: 'fireworks',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['new year', 'burst', 'celebrate', 'display', 'night'],
  animation: 'pop',
  colors: {},
  ink: '#d4af37',
  shapes: [
    ['l', 'M10.5 13.5h.01'],
    ['l', 'M13 13.5h2M10.5 16v2M8 13.5H6M10.5 11V9'],
    ['l', 'M12.27 15.27l1.41 1.41M8.73 15.27l-1.41 1.41M8.73 11.73 7.32 10.32M12.27 11.73l1.41-1.41'],
    ['l', 'M16.04 15.8l2.31.95M12.8 19.04l.95 2.31M8.2 19.04l-.95 2.31M4.96 15.8l-2.31.95'],
    ['l', 'M4.96 11.2l-2.31-.95M8.2 7.96l-.95-2.31M12.8 7.96l.95-2.31M16.04 11.2l2.31-.95'],
    ['l', 'M19 3.6V2M20.4 5H22M19 6.4V8M17.6 5H16'],
    ['l', 'M20.7 3.3h.01M20.7 6.7h.01M17.3 6.7h.01M17.3 3.3h.01'],
  ],
});

export const Rocket = /*#__PURE__*/ createIcon({
  name: 'rocket',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['firework', 'new year', 'launch', 'bottle rocket', 'spark'],
  animation: 'bounce',
  colors: { a: '#c81e3a', b: '#e2b93b', c: '#ffb327' },
  ink: '#6b1a28',
  shapes: [
    ['l', 'M11.66 12.34 5.3 18.7'],
    ['a', 'M15.62 4.98l3.4 3.4-5.66 5.66-3.4-3.4z'],
    ['b', 'M20.5 3.5l-1.48 4.88-3.4-3.4z'],
    ['k', 'M11.73 8.87l3.4 3.4'],
    ['c', 'M6.5 8.5q.3 1.7 2 2-1.7.3-2 2-.3-1.7-2-2 1.7-.3 2-2z'],
    ['c', 'M13.5 16.5q.3 1.7 2 2-1.7.3-2 2-.3-1.7-2-2 1.7-.3 2-2z'],
    ['l', 'M4 15h.01'],
    ['l', 'M9 20.5h.01'],
  ],
});

export const Confetti = /*#__PURE__*/ createIcon({
  name: 'confetti',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'celebrate', 'streamers', 'new year', 'paper'],
  animation: 'float',
  colors: { a: '#e23a50', b: '#3f7bdc', d: '#e2b93b', e: '#2a9d8f' },
  ink: '#3b3f55',
  shapes: [
    ['a', 'M5.04 3.56l3.12 1.8-1.2 2.08-3.12-1.8z'],
    ['b', 'M16.34 12.36l3.12-1.8 1.2 2.08-3.12 1.8z'],
    ['d', 'M10.64 9.84l1.8 3.12-2.08 1.2-1.8-3.12z'],
    ['e', 'M3.84 17.86l3.12-1.8 1.2 2.08-3.12 1.8z'],
    ['l', 'M13.5 5.5c.8-2 2.6-2 3.2 0s2.4 2 3.2 0'],
    ['l', 'M13.5 19.5c.8-2 2.6-2 3.2 0s2.4 2 3.2 0'],
    ['l', 'M11 6.5h.01'],
    ['l', 'M3.5 11.5h.01'],
    ['l', 'M15 16h.01'],
    ['l', 'M21 16.5h.01'],
    ['l', 'M10.8 17.8h.01'],
  ],
});

export const PartyPopper = /*#__PURE__*/ createIcon({
  name: 'party-popper',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'celebrate', 'confetti', 'tada', 'congratulations'],
  animation: 'pop',
  colors: { a: '#8f7cf0', b: '#e2b93b', d: '#e23a50' },
  ink: '#4a3d9e',
  shapes: [
    ['a', 'M3 21 7.81 10.25l5.94 5.94z'],
    ['k', 'M4.75 17.09l2.16 2.16'],
    ['k', 'M6.28 13.68l4.04 4.04'],
    ['l', 'M10.5 9.5c1.5-1 1.5-2.5 0-3.5s-1.5-2.5 0-3.5'],
    ['l', 'M14.5 13.5c1 1.5 2.5 1.5 3.5 0s2.5-1.5 3.5 0'],
    ['b', 'M14.04 4.06l3.12 1.8-1.2 2.08-3.12-1.8z'],
    ['d', 'M20.14 6.34l1.8 3.12-2.08 1.2-1.8-3.12z'],
    ['l', 'M13.6 10.3h.01'],
    ['l', 'M16.8 10.6h.01'],
    ['l', 'M19.5 3.5h.01'],
  ],
});

export const Balloon = /*#__PURE__*/ createIcon({
  name: 'balloon',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'birthday', 'celebrate', 'float', 'helium'],
  animation: 'float',
  colors: { a: '#e23a50' },
  ink: '#9c1f33',
  shapes: [
    ['a', 'M12 2c3.6 0 6 2.9 6 6.6 0 3.8-3 7.4-6 7.4s-6-3.6-6-7.4C6 4.9 8.4 2 12 2z'],
    ['a', 'M12 16l1.3 1.9h-2.6z'],
    ['k', 'M8.7 7.2a3.6 3.6 0 0 1 2.4-2.6'],
    ['l', 'M12 17.9c-1.3.7-1.3 1.4 0 2.05s1.3 1.35 0 2.05'],
  ],
});

export const Balloons = /*#__PURE__*/ createIcon({
  name: 'balloons',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'birthday', 'celebrate', 'bunch', 'helium'],
  animation: 'float',
  colors: { a: '#e23a50', b: '#3f7bdc', d: '#e2b93b' },
  ink: '#3b3f55',
  shapes: [
    ['l', 'M5.8 14.2Q8 19 12 21.5'],
    ['l', 'M18.2 14.2Q16 19 12 21.5'],
    ['l', 'M12 10.7v10.8'],
    ['a', 'e', 5.8, 10, 3.3, 4.2],
    ['d', 'e', 18.2, 10, 3.3, 4.2],
    ['b', 'e', 12, 6.5, 3.3, 4.2],
  ],
});

export const ClockMidnight = /*#__PURE__*/ createIcon({
  name: 'clock-midnight',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['new year', 'countdown', 'twelve', 'time', 'midnight'],
  animation: 'pulse',
  colors: { a: '#f7f3e8' },
  ink: '#1a1a1a',
  shapes: [
    ['a', 'c', 11.5, 13, 8],
    ['k', 'M11.5 5v1.5'],
    ['k', 'M19.5 13H18'],
    ['k', 'M11.5 21v-1.5'],
    ['k', 'M3.5 13H5'],
    ['k', 'M11.5 13V8.8'],
    ['l', 'M19.5 2.5v4M17.5 4.5h4'],
    ['l', 'M5 2.5v3M3.5 4h3'],
  ],
});

export const PartyHat = /*#__PURE__*/ createIcon({
  name: 'party-hat',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'birthday', 'celebrate', 'cone', 'new year'],
  animation: 'bounce',
  colors: { a: '#3f7bdc', b: '#e2b93b' },
  ink: '#24498f',
  shapes: [
    ['a', 'M11 5.73 5.5 18h13L13 5.73a2 2 0 0 1-2 0z'],
    ['k', 'M6.4 16l9.57-3.64'],
    ['k', 'M8.41 11.5l6.13-2.33'],
    ['b', 'c', 12, 4, 2],
    ['b', 'r', 4, 18, 16, 3.5, 1.5],
  ],
});

export const PartyHorn = /*#__PURE__*/ createIcon({
  name: 'party-horn',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'blowout', 'noisemaker', 'new year', 'celebrate'],
  animation: 'pop',
  colors: { a: '#2a9d8f', b: '#e2b93b' },
  ink: '#1c6b62',
  shapes: [
    ['a', 'M6 14.5h5.92a5 5 0 1 1 4.58 3H6z'],
    ['k', 'M11.92 14.5h4.58a2.25 2.25 0 0 0 0-4.5 1.3 1.3 0 0 0 0 2.6'],
    ['b', 'M6 14.5v3L2.5 17v-2z'],
    ['l', 'M5.5 10.5h.01'],
    ['l', 'M9.5 7.5h.01'],
    ['l', 'M10 20.5h.01'],
  ],
});

export const Sparkler = /*#__PURE__*/ createIcon({
  name: 'sparkler',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['sparks', 'new year', 'celebrate', 'firework', 'light'],
  animation: 'twinkle',
  colors: { c: '#ffcf70' },
  ink: '#5a554a',
  shapes: [
    ['l', 'M3 21.5 13.18 10'],
    ['c', 'M14.5 4q.6 3.9 4.5 4.5-3.9.6-4.5 4.5-.6-3.9-4.5-4.5 3.9-.6 4.5-4.5z'],
    ['l', 'M17.33 5.67l1.41-1.41'],
    ['l', 'M11.67 5.67l-1.41-1.41'],
    ['l', 'M17.33 11.33l1.41 1.41'],
    ['l', 'M14.5 2h.01'],
    ['l', 'M21 8.5h.01'],
    ['l', 'M14.5 15h.01'],
    ['l', 'M8 8.5h.01'],
  ],
});

export const DiscoBall = /*#__PURE__*/ createIcon({
  name: 'disco-ball',
  category: 'celebration',
  symbol: 'commercial',
  tags: ['party', 'dance', 'mirror ball', 'new year', 'music'],
  animation: 'sway',
  colors: { a: '#c9ccd1' },
  ink: '#5b6068',
  shapes: [
    ['l', 'M12 2v4'],
    ['a', 'c', 12, 13.5, 7.5],
    ['k', 'M5.37 10h13.26'],
    ['k', 'M4.5 13.5h15'],
    ['k', 'M5.37 17h13.26'],
    ['k', 'e', 12, 13.5, 3.4, 7.5],
    ['k', 'M12 6v15'],
    ['l', 'M20.5 4v3M19 5.5h3'],
    ['l', 'M4.5 3.75v2.5M3.25 5h2.5'],
  ],
});

export const Calendar = /*#__PURE__*/ createIcon({
  name: 'calendar',
  category: 'celebration',
  symbol: 'seasonal',
  tags: ['date', 'day', 'schedule', 'countdown', 'event'],
  animation: 'pulse',
  colors: { a: '#c81e3a', b: '#ffffff', e: '#e2b93b' },
  ink: '#3d2a2e',
  shapes: [
    ['b', 'M3 9.5h18V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
    ['a', 'M3 9.5V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5z'],
    ['l', 'M8 3v4'],
    ['l', 'M16 3v4'],
    ['e', 'M15 12.2l.82 2.07 2.22.14-1.71 1.42.55 2.16L15 16.8l-1.88 1.19.55-2.16-1.71-1.42 2.22-.14z'],
    ['k', 'M7.5 13.5h.01'],
    ['k', 'M7.5 17.5h.01'],
  ],
});

export const MusicNotes = /*#__PURE__*/ createIcon({
  name: 'music-notes',
  category: 'celebration',
  symbol: 'seasonal',
  tags: ['music', 'song', 'carol', 'melody', 'sing'],
  animation: 'bounce',
  colors: { a: '#3b4cc0' },
  ink: '#2a3690',
  shapes: [
    ['a', 'e', 8.5, 18.5, 2.5, 1.9],
    ['a', 'e', 17.5, 16.5, 2.5, 1.9],
    ['l', 'M11 18.5V7l9-2v11.5'],
    ['a', 'e', 5.3, 11, 1.8, 1.4],
    ['l', 'M7.1 11V3.5c.3 1.6 1.8 1.6 1.8 3.4'],
  ],
});

export const Sparkles = /*#__PURE__*/ createIcon({
  name: 'sparkles',
  category: 'celebration',
  symbol: 'seasonal',
  tags: ['shine', 'glitter', 'magic', 'stars', 'twinkle'],
  animation: 'twinkle',
  colors: { a: '#e2b93b' },
  ink: '#a8841c',
  shapes: [
    ['a', 'M9.5 6q1.2 6.3 7.5 7.5-6.3 1.2-7.5 7.5-1.2-6.3-7.5-7.5 6.3-1.2 7.5-7.5z'],
    ['a', 'M17.5 2.5q.7 3.3 4 4-3.3.7-4 4-.7-3.3-4-4 3.3-.7 4-4z'],
    ['a', 'M18.5 15.2q.5 2.3 2.8 2.8-2.3.5-2.8 2.8-.5-2.3-2.8-2.8 2.3-.5 2.8-2.8z'],
  ],
});

export const Heart = /*#__PURE__*/ createIcon({
  name: 'heart',
  category: 'celebration',
  symbol: 'seasonal',
  tags: ['love', 'care', 'favourite', 'like', 'kindness'],
  animation: 'pulse',
  colors: { a: '#e23a50' },
  ink: '#a3233a',
  shapes: [['a', 'M12 20.5 3.88 11.94A5 5 0 1 1 12 6.32 5 5 0 1 1 20.12 11.94z']],
});
