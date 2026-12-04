import { defineTheme } from './types';
import { northernWinterWindow, solsticeInstant } from './schedule';

/** Winter Wonderland: snow, ice and frosted glass. No holiday implied. */
export const winterWonderland = defineTheme({
  id: 'winter-wonderland',
  name: 'Winter Wonderland',
  group: 'secular',
  description: 'Snowflakes, icicles and frosted glass, in ice blue, silver and white.',
  symbols: ['seasonal'],
  greeting: 'Warm wishes this winter',
  greetings: ['Warm wishes this winter', 'Let it snow', 'Welcome, winter'],
  icons: ['snowflake', 'icicles', 'snowman', 'snowy-hills', 'ice-crystal', 'mittens', 'ice-skate'],
  swatches: ['#0b6e99', '#5b6b7a', '#9fd8ef', '#f2f8fc'],
  ambient: ['snow', 'aurora'],
  art: ['snowman', 'snow-globe'],
  calendar: { label: 'Winter countdown', unit: 'day', days: 12 },
  countdown: { label: 'The first day of winter', target: (year) => solsticeInstant(year, 'december') },
  schedule: northernWinterWindow,
});
