import type { ArtDefinition } from './types';
import { santa } from './art/santa';
import { snowman } from './art/snowman';
import { christmasTree } from './art/christmas-tree';
import { reindeer } from './art/reindeer';
import { gingerbreadHouse } from './art/gingerbread-house';
import { nativity } from './art/nativity';
import { hanukkiah } from './art/hanukkiah';
import { kinara } from './art/kinara';
import { giftBoxes } from './art/gift-boxes';
import { snowGlobe } from './art/snow-globe';
import { lantern } from './art/lantern';

/** Every illustration, in the order the documentation presents them. */
export const artworks: readonly ArtDefinition[] = [
  santa,
  snowman,
  christmasTree,
  reindeer,
  gingerbreadHouse,
  nativity,
  hanukkiah,
  kinara,
  giftBoxes,
  snowGlobe,
  lantern,
];

export function getArt(name: string): ArtDefinition | undefined {
  return artworks.find((art) => art.name === name);
}
