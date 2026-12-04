import { defineTheme } from './types';
import { addDays, hanukkahFirstDay, hanukkahWindow } from './schedule';

/** Hanukkah, the Festival of Lights: eight nights beginning on 25 Kislev. */
export const hanukkah = defineTheme({
  id: 'hanukkah',
  name: 'Hanukkah',
  group: 'faith',
  description: 'The Jewish Festival of Lights, in blue, silver, white and gold.',
  symbols: ['religious', 'cultural'],
  greeting: 'Happy Hanukkah',
  greetings: ['Happy Hanukkah', 'Chag Hanukkah Sameach', 'Chag Urim Sameach'],
  icons: ['hanukkiah', 'dreidel', 'star-of-david', 'gelt', 'sufganiyah', 'latkes'],
  swatches: ['#1447a8', '#54627d', '#c79a1b', '#f5f8fd'],
  ambient: ['candle-glow', 'stars'],
  art: ['hanukkiah'],
  candles: {
    kind: 'hanukkiah',
    label: 'Hanukkiah',
    candles: [
      { color: '#3f7bdc', label: 'Eighth night' },
      { color: '#eef3fc', label: 'Seventh night' },
      { color: '#3f7bdc', label: 'Sixth night' },
      { color: '#eef3fc', label: 'Fifth night' },
      { color: '#e2b93b', raised: true, label: 'Shamash, the helper candle' },
      { color: '#eef3fc', label: 'Fourth night' },
      { color: '#3f7bdc', label: 'Third night' },
      { color: '#eef3fc', label: 'Second night' },
      { color: '#3f7bdc', label: 'First night' },
    ],
    // Candles are placed from right to left, one more each night.
    lightingOrder: [8, 7, 6, 5, 3, 2, 1, 0],
    alwaysLit: [4],
    unlit: 'absent',
    unit: 'night',
  },
  calendar: { label: 'Eight nights of Hanukkah', unit: 'night', days: 8 },
  countdown: {
    label: 'The first night of Hanukkah',
    // The first candle is lit at nightfall on the evening before 25 Kislev.
    target: (year) => {
      const first = hanukkahFirstDay(year);
      return first ? addDays(first, -1) : null;
    },
  },
  schedule: hanukkahWindow,
  note: 'Uses Jewish religious imagery. The hanukkiah has nine branches; candles are placed right to left and kindled left to right, with the shamash set apart.',
});
