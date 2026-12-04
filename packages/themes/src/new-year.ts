import { defineTheme } from './types';
import { localDate, newYearWindow } from './schedule';

/** New Year's celebration: fireworks, confetti and the countdown to midnight. */
export const newYear = defineTheme({
  id: 'new-year',
  name: 'New Year’s Celebration',
  group: 'secular',
  description: 'Fireworks, confetti and countdown clocks, in metallic gold, silver and black.',
  symbols: ['commercial', 'seasonal'],
  greeting: 'Happy New Year',
  greetings: ['Happy New Year', 'Cheers to the year ahead', 'Here’s to new beginnings'],
  icons: ['fireworks', 'confetti', 'clock-midnight', 'balloons', 'champagne', 'party-popper', 'disco-ball'],
  swatches: ['#1a1a1a', '#6b6f76', '#d4af37', '#faf8f2'],
  ambient: ['fireworks', 'confetti', 'glitter'],
  art: ['gift-boxes'],
  calendar: { label: 'Countdown to midnight', unit: 'day', days: 10 },
  countdown: { label: 'Midnight', target: (year) => localDate(year + 1, 1, 1) },
  schedule: newYearWindow,
});
