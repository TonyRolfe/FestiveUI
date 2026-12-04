import { defineTheme } from './types';
import { fixedWindow, localDate } from './schedule';

/** Classic secular Christmas: Santa, trees, candy canes and presents. */
export const christmasClassic = defineTheme({
  id: 'christmas-classic',
  name: 'Classic Christmas',
  group: 'secular',
  description: 'Santa, reindeer, trees and presents, in red, green, white and gold.',
  symbols: ['commercial', 'seasonal'],
  greeting: 'Merry Christmas',
  greetings: ['Merry Christmas', 'Season’s greetings', 'Ho ho ho!', 'Happy Christmas'],
  icons: ['santa', 'reindeer', 'christmas-tree', 'candy-cane', 'stocking', 'gift', 'ornament', 'bell'],
  swatches: ['#165b33', '#bb2528', '#f8b229', '#fffaf0'],
  ambient: ['snow', 'lights'],
  art: ['santa', 'christmas-tree', 'reindeer', 'gift-boxes', 'snow-globe'],
  calendar: { label: 'Advent calendar', unit: 'day', days: 24 },
  countdown: { label: 'Christmas Day', target: (year) => localDate(year, 12, 25) },
  schedule: fixedWindow({ startMonth: 12, startDay: 1, endMonth: 12, endDay: 26 }),
});
