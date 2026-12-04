import { defineTheme } from './types';
import { christmasWindow, localDate } from './schedule';

/** Traditional Christian Christmas: the Nativity, Advent and the season through Epiphany. */
export const christmasTraditional = defineTheme({
  id: 'christmas-traditional',
  name: 'Traditional Christmas',
  group: 'faith',
  description: 'The Christian celebration of the Nativity, in gold, burgundy, ivory and royal blue.',
  symbols: ['religious', 'seasonal'],
  greeting: 'Merry Christmas',
  greetings: ['Merry Christmas', 'A blessed Christmas', 'Joy to the world', 'Peace on earth'],
  icons: ['star-of-bethlehem', 'nativity', 'angel', 'cross', 'advent-wreath', 'votive-candle', 'church', 'dove'],
  swatches: ['#7b1e2b', '#1f3f8f', '#c9a227', '#fbf6ea'],
  ambient: ['stars', 'candle-glow'],
  art: ['nativity', 'lantern'],
  candles: {
    kind: 'advent',
    label: 'Advent wreath candles',
    candles: [
      { color: '#5b2a86', label: 'First Sunday of Advent' },
      { color: '#5b2a86', label: 'Second Sunday of Advent' },
      { color: '#e58fa6', label: 'Third Sunday of Advent (Gaudete)' },
      { color: '#5b2a86', label: 'Fourth Sunday of Advent' },
    ],
    lightingOrder: [0, 1, 2, 3],
    unlit: 'unlit',
    unit: 'week',
  },
  calendar: { label: 'Advent calendar', unit: 'day', days: 24 },
  countdown: { label: 'Christmas Day', target: (year) => localDate(year, 12, 25) },
  schedule: christmasWindow(),
  note: 'Uses Christian religious imagery. Advent candles follow the Western custom of three violet and one rose; some churches use blue or white.',
});
