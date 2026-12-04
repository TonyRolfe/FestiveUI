import { defineArt } from '../types';

export const snowman = defineArt({
  name: 'snowman',
  title: 'Snowman',
  label: 'A snowman with a top hat, a striped scarf, a carrot nose and twig arms',
  symbol: 'seasonal',
  animated: true,
  parts: [
    'ground',
    'arm arm--left',
    'arm arm--right',
    'base',
    ['torso', 'buttons'],
    'scarf-tail',
    'scarf',
    ['head', 'eyes', 'nose', 'mouth'],
    ['hat', ['hat-crown', 'hat-band']],
  ],
});
