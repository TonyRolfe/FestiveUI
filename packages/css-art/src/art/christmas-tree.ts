import { defineArt } from '../types';

export const christmasTree = defineArt({
  name: 'christmas-tree',
  title: 'Christmas tree',
  label: 'A decorated evergreen with a glowing star, ornaments, a trunk and two small gifts at the base',
  symbol: 'commercial',
  animated: true,
  parts: [
    'ground',
    'gift gift--left',
    'gift gift--right',
    'trunk',
    'tier tier--3',
    'tier tier--2',
    'tier tier--1',
    'ornament ornament--a',
    'ornament ornament--b',
    'ornament ornament--c',
    'ornament ornament--d',
    'star',
  ],
});
