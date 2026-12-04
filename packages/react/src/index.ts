/**
 * @festive-ui/react
 *
 * React components, HolidayProvider and hooks for FestiveUI.
 *
 * Styles are separate. Import them once at the root of your application:
 *
 *   import '@festive-ui/react/styles.css';
 *
 * Or compose the pieces yourself:
 *
 *   import '@festive-ui/core/festive.css';
 *   import '@festive-ui/themes/all.css';
 *   import '@festive-ui/icons/icons.css';
 *   import '@festive-ui/animations/animations.css';
 *   import '@festive-ui/css-art/css-art.css';
 */

export * from './provider';
export * from './components';
export * from './holiday';
export { Effect, type EffectProps } from './effects/Effect';
export {
  CssArt,
  createArt,
  SantaArt,
  SnowmanArt,
  ChristmasTreeArt,
  ReindeerArt,
  GingerbreadHouseArt,
  NativityArt,
  HanukkiahArt,
  KinaraArt,
  GiftBoxesArt,
  SnowGlobeArt,
  LanternArt,
  type ArtProps,
  type ArtComponent,
  type CssArtProps,
} from '@festive-ui/css-art/react';
export { HolidayIcon, type HolidayIconProps } from '@festive-ui/icons';
