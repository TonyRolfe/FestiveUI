import { defineArt } from '../types';

export const reindeer = defineArt({
  name: 'reindeer',
  title: 'Reindeer',
  label: 'A reindeer head with branching antlers, a red glowing nose and a collar with a gold bell',
  symbol: 'commercial',
  animated: true,
  parts: [
    'antler antler--left',
    'antler antler--right',
    'ear ear--left',
    'ear ear--right',
    'head',
    'muzzle',
    'eyes',
    'nose',
    'collar',
    'bell',
  ],
});
