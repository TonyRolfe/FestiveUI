import { defineArt } from '../types';

export const giftBoxes = defineArt({
  name: 'gift-boxes',
  title: 'Gift boxes',
  label: 'A stack of three wrapped presents of different sizes with ribbons and bows',
  symbol: 'commercial',
  animated: true,
  parts: [
    'shadow',
    ['box box--large', 'lid lid--large', 'bow bow--large'],
    ['box box--medium', 'lid lid--medium', 'bow bow--medium'],
    ['box box--small', 'lid lid--small', 'bow bow--small'],
  ],
});
