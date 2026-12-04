import { defineTheme } from './types';
import { fixedWindow, localDate } from './schedule';

/** North Pole: elves, the toy workshop, gingerbread and peppermint. */
export const northPole = defineTheme({
  id: 'north-pole',
  name: 'North Pole',
  group: 'secular',
  description: 'Elves, toy workshops, gingerbread and peppermint, with playful type.',
  symbols: ['commercial', 'seasonal'],
  greeting: 'Greetings from the North Pole',
  greetings: ['Greetings from the North Pole', 'The workshop is open!', 'Made with care by the elves'],
  icons: ['elf-hat', 'workshop', 'gingerbread-house', 'peppermint', 'sleigh', 'toy-train', 'north-pole-sign', 'gingerbread-man'],
  swatches: ['#c81e3a', '#0f766e', '#9a5a24', '#fff5f6'],
  ambient: ['snow', 'lights'],
  art: ['gingerbread-house', 'santa', 'reindeer', 'gift-boxes'],
  calendar: { label: 'Workshop countdown', unit: 'day', days: 24 },
  countdown: { label: 'Sleigh departure', target: (year) => localDate(year, 12, 24) },
  schedule: fixedWindow({ startMonth: 12, startDay: 1, endMonth: 12, endDay: 25 }),
});
