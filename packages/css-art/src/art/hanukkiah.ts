import { defineArt } from '../types';

export const hanukkiah = defineArt({
  name: 'hanukkiah',
  title: 'Hanukkiah',
  label:
    'A nine-branched Hanukkah menorah: eight candles in one even row and a raised shamash in the centre, all lit',
  symbol: 'religious',
  animated: true,
  parts: [
    'base',
    'stem',
    'arm arm--l4',
    'arm arm--l3',
    'arm arm--l2',
    'arm arm--l1',
    'arm arm--r1',
    'arm arm--r2',
    'arm arm--r3',
    'arm arm--r4',
    'shamash-stem',
    ['candle candle--0', 'flame flame--0'],
    ['candle candle--1', 'flame flame--1'],
    ['candle candle--2', 'flame flame--2'],
    ['candle candle--3', 'flame flame--3'],
    ['candle candle--shamash', 'flame flame--shamash'],
    ['candle candle--4', 'flame flame--4'],
    ['candle candle--5', 'flame flame--5'],
    ['candle candle--6', 'flame flame--6'],
    ['candle candle--7', 'flame flame--7'],
  ],
});
