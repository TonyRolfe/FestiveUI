import { defineTheme } from './types';
import { kwanzaaWindow, localDate } from './schedule';

/** Kwanzaa: seven days celebrating African-American and Pan-African family, community and culture. */
export const kwanzaa = defineTheme({
  id: 'kwanzaa',
  name: 'Kwanzaa',
  group: 'cultural',
  description: 'The kinara, the seven candles and the seven principles, in red, black and green.',
  symbols: ['cultural'],
  greeting: 'Happy Kwanzaa',
  greetings: ['Happy Kwanzaa', 'Heri za Kwanzaa', 'Habari gani?'],
  icons: ['kinara', 'unity-cup', 'mkeka', 'corn', 'fruit-basket', 'drum', 'gift'],
  swatches: ['#1b6b34', '#b3161b', '#141210', '#fbf7ef'],
  ambient: ['candle-glow'],
  art: ['kinara'],
  candles: {
    kind: 'kinara',
    label: 'Kinara with the Mishumaa Saba, the seven candles',
    candles: [
      { color: '#c8102e', label: 'Red candle: the struggle' },
      { color: '#c8102e', label: 'Red candle: the struggle' },
      { color: '#c8102e', label: 'Red candle: the struggle' },
      { color: '#1a1a1a', raised: true, label: 'Black candle: the people, and Umoja (unity)' },
      { color: '#1b8a3f', label: 'Green candle: the future and hope' },
      { color: '#1b8a3f', label: 'Green candle: the future and hope' },
      { color: '#1b8a3f', label: 'Green candle: the future and hope' },
    ],
    // The black candle first, then from left to right: red, then green.
    lightingOrder: [3, 0, 1, 2, 4, 5, 6],
    unlit: 'unlit',
    unit: 'day',
  },
  calendar: {
    label: 'Nguzo Saba: the seven principles',
    unit: 'day',
    days: ['Umoja', 'Kujichagulia', 'Ujima', 'Ujamaa', 'Nia', 'Kuumba', 'Imani'],
  },
  countdown: { label: 'The first day of Kwanzaa', target: (year) => localDate(year, 12, 26) },
  schedule: kwanzaaWindow,
  note: 'The kinara holds one black candle in the centre, three red to its left and three green to its right. The default lighting order follows the official guidance (black, then left to right); an alternating order is also widely practised and can be set on CandleDisplay.',
});
