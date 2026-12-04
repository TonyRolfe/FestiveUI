import { defineTheme } from './types';
import { solsticeInstant, winterSolsticeWindow } from './schedule';

/** Winter Solstice: the longest night and the return of the light. */
export const winterSolstice = defineTheme({
  id: 'winter-solstice',
  name: 'Winter Solstice',
  group: 'cultural',
  description: 'Moons, stars, evergreen and candlelight, in deep forest green and midnight blue.',
  symbols: ['seasonal'],
  greeting: 'Happy Solstice',
  greetings: ['Happy Solstice', 'Welcome back, light', 'Blessings of the longest night'],
  icons: ['crescent-moon', 'evergreen-branch', 'shooting-star', 'sun-solstice', 'candle', 'pine-cone', 'evergreen-tree'],
  swatches: ['#1f5135', '#1e2f5c', '#c9962b', '#f3f6f1'],
  ambient: ['stars', 'aurora', 'candle-glow'],
  art: ['lantern', 'christmas-tree'],
  candles: {
    kind: 'row',
    label: 'Solstice candles',
    candles: [
      { color: '#f3ead2', label: 'Candle' },
      { color: '#f3ead2', raised: true, label: 'Candle' },
      { color: '#f3ead2', label: 'Candle' },
    ],
    lightingOrder: [1, 0, 2],
    unlit: 'unlit',
    unit: 'night',
  },
  calendar: { label: 'Nights to the solstice', unit: 'night', days: 21 },
  countdown: { label: 'The solstice', target: (year) => solsticeInstant(year, 'december') },
  schedule: winterSolsticeWindow(),
  note: 'The solstice falls in December in the northern hemisphere and June in the southern; pass a hemisphere to winterSolsticeWindow when scheduling.',
});
