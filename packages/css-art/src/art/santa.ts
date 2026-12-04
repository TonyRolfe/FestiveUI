import { defineArt } from '../types';

export const santa = defineArt({
  name: 'santa',
  title: 'Santa',
  label: 'Santa Claus from the waist up: red hat with pompom, rosy face, white beard, red coat and black belt with gold buckle',
  symbol: 'commercial',
  animated: true,
  parts: [
    'coat',
    'belt',
    'buckle',
    'beard',
    'face',
    'eyes',
    'nose',
    'mustache',
    ['hat', 'brim', 'pompom'],
  ],
});
