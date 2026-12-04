import { defineTheme } from './types';
import { fixedWindow, localDate } from './schedule';

/** Universal Happy Holidays: festive without belonging to any one tradition. */
export const happyHolidays = defineTheme({
  id: 'happy-holidays',
  name: 'Happy Holidays',
  group: 'cultural',
  description: 'Nonreligious lights, sparkle and abstract pattern, with a palette you can configure.',
  symbols: ['seasonal'],
  greeting: 'Happy Holidays',
  greetings: ['Happy Holidays', 'Season’s greetings', 'Warm wishes', 'Wishing you joy'],
  icons: ['sparkles', 'light-string', 'star', 'gift', 'snowflake', 'bow', 'garland'],
  swatches: ['#3b4cc0', '#b02a63', '#d99a1c', '#fafafc'],
  ambient: ['lights', 'glitter'],
  art: ['gift-boxes', 'lantern'],
  calendar: { label: 'Holiday countdown', unit: 'day', days: 12 },
  countdown: { label: 'The new year', target: (year) => localDate(year + 1, 1, 1) },
  schedule: fixedWindow({ startMonth: 12, startDay: 1, endMonth: 1, endDay: 1 }),
});
