import { defineArt } from '../types';

export const gingerbreadHouse = defineArt({
  name: 'gingerbread-house',
  title: 'Gingerbread house',
  label: 'A gingerbread house with icing-scalloped roof, candy cane posts, a door, a window and a chimney',
  symbol: 'commercial',
  animated: true,
  parts: [
    'ground',
    'wall',
    'roof',
    'chimney',
    'smoke',
    'door',
    'window',
    'cane cane--left',
    'cane cane--right',
    'candy candy--a',
    'candy candy--b',
  ],
});
