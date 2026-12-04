import { defineArt } from '../types';

export const snowGlobe = defineArt({
  name: 'snow-globe',
  title: 'Snow globe',
  label: 'A snow globe on a wooden base containing a tiny evergreen and cabin with falling snow inside',
  symbol: 'seasonal',
  animated: true,
  parts: [
    'base',
    ['globe', 'scene', 'tree', 'cabin', 'snow'],
    'highlight',
  ],
});
