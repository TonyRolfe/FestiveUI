import { defineTheme } from './types';
import { localDate, velitasWindow } from './schedule';

/** Día de las Velitas: Colombia's Day of the Little Candles, on the eve of 8 December. */
export const velitas = defineTheme({
  id: 'velitas',
  name: 'Día de las Velitas',
  group: 'cultural',
  description: 'Colombia’s night of little candles and paper lanterns, in warm amber and deep blue.',
  symbols: ['cultural', 'religious'],
  greeting: 'Feliz Día de las Velitas',
  greetings: ['Feliz Día de las Velitas', 'Feliz Noche de las Velitas', 'Que la luz ilumine tu hogar'],
  icons: ['velita', 'paper-lantern', 'candle-lantern', 'candle', 'bunuelo', 'star'],
  swatches: ['#143a7b', '#a14e00', '#ffb627', '#fff7e8'],
  ambient: ['candle-glow', 'stars'],
  art: ['lantern'],
  candles: {
    kind: 'row',
    label: 'Velitas',
    candles: [
      { color: '#e63946', label: 'Velita' },
      { color: '#ffb627', label: 'Velita' },
      { color: '#2a9d8f', label: 'Velita' },
      { color: '#f4f1de', label: 'Velita' },
      { color: '#3a86ff', label: 'Velita' },
      { color: '#ff7b00', label: 'Velita' },
      { color: '#c77dff', label: 'Velita' },
    ],
    lightingOrder: [0, 1, 2, 3, 4, 5, 6],
    unlit: 'unlit',
    unit: 'night',
  },
  countdown: { label: 'La Noche de las Velitas', target: (year) => localDate(year, 12, 7) },
  schedule: velitasWindow,
  note: 'Celebrated on the night of 7 December, the eve of the Feast of the Immaculate Conception, when families light candles and faroles along streets and windowsills.',
});
