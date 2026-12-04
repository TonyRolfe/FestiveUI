import { defineArt } from '../types';

export const lantern = defineArt({
  name: 'lantern',
  title: 'Candle lanterns',
  label: 'Three candle lanterns of different sizes standing together, each with a warm glow and a flame',
  symbol: 'seasonal',
  animated: true,
  parts: [
    'glow',
    ['lantern lantern--left', 'cap cap--left', 'glass glass--left', 'flame flame--left'],
    ['lantern lantern--right', 'cap cap--right', 'glass glass--right', 'flame flame--right'],
    ['lantern lantern--center', 'cap cap--center', 'glass glass--center', 'flame flame--center'],
  ],
});
