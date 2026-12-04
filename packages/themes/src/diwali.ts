import { defineTheme } from './types';
import { diwaliMainDay, diwaliWindow } from './schedule';

/** Diwali (Deepavali), the festival of lights. */
export const diwali = defineTheme({
  id: 'diwali',
  name: 'Diwali',
  group: 'faith',
  description: 'The festival of lights, in gold, saffron, purple and magenta.',
  symbols: ['religious', 'cultural'],
  greeting: 'Happy Diwali',
  greetings: ['Happy Diwali', 'Shubh Deepavali', 'Diwali ki Shubhkamnayein'],
  icons: ['diya', 'rangoli', 'lotus', 'diwali-lantern', 'mithai', 'sparkler', 'fireworks'],
  swatches: ['#6a1b9a', '#b0125f', '#f39c12', '#fff8ec'],
  ambient: ['candle-glow', 'glitter', 'fireworks'],
  art: ['lantern'],
  candles: {
    kind: 'diyas',
    label: 'Row of diyas',
    candles: [
      { color: '#c0621f', label: 'Dhanteras' },
      { color: '#c0621f', label: 'Naraka Chaturdashi' },
      { color: '#c0621f', label: 'Lakshmi Puja' },
      { color: '#c0621f', label: 'Govardhan Puja' },
      { color: '#c0621f', label: 'Bhai Dooj' },
    ],
    lightingOrder: [0, 1, 2, 3, 4],
    unlit: 'unlit',
    unit: 'day',
  },
  calendar: {
    label: 'Five days of Diwali',
    unit: 'day',
    days: ['Dhanteras', 'Naraka Chaturdashi', 'Lakshmi Puja', 'Govardhan Puja', 'Bhai Dooj'],
  },
  countdown: { label: 'Diwali', target: (year) => diwaliMainDay(year) },
  schedule: diwaliWindow(),
  note: 'Diwali is observed by Hindus, Jains, Sikhs and some Buddhists, with customs and dates that vary by region. Dates come from a table reckoned for New Delhi and can be overridden.',
});
