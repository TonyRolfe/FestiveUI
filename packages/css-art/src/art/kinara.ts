import { defineArt } from '../types';

export const kinara = defineArt({
  name: 'kinara',
  title: 'Kinara',
  label:
    'A Kwanzaa kinara with seven candles: three red on the left, one black in the centre, and three green on the right, all lit, standing on a woven mat',
  symbol: 'cultural',
  animated: true,
  parts: [
    'mat',
    'holder',
    ['candle candle--red-1', 'flame flame--0'],
    ['candle candle--red-2', 'flame flame--1'],
    ['candle candle--red-3', 'flame flame--2'],
    ['candle candle--black', 'flame flame--3'],
    ['candle candle--green-1', 'flame flame--4'],
    ['candle candle--green-2', 'flame flame--5'],
    ['candle candle--green-3', 'flame flame--6'],
  ],
});
