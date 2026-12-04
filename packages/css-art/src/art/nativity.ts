import { defineArt } from '../types';

export const nativity = defineArt({
  name: 'nativity',
  title: 'Nativity silhouette',
  label:
    'A nativity silhouette under a night sky: a stable, a manger with a warm glow, two kneeling figures, and the Star of Bethlehem above',
  symbol: 'religious',
  animated: true,
  parts: [
    'sky',
    'star',
    'ground',
    'stable',
    'figure figure--left',
    'figure figure--right',
    ['manger', 'glow'],
  ],
});
