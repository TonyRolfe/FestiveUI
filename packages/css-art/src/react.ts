import { createElement } from 'react';
import type { CSSProperties, HTMLAttributes, JSX, ReactNode } from 'react';
import type { ArtDefinition, ArtNode } from './types';
import { artNodeChildren, artNodeName, artPartClass, artSizeValue, assertArtName } from './render';
import { getArt } from './registry';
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

export interface ArtProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** A CSS length, percentage, or calc/min/max/clamp/var expression. Numbers are pixels. */
  size?: number | string;
  /** Accessible description. Defaults to the illustration's own label. */
  label?: string;
  /** Hide the illustration from assistive technology. */
  decorative?: boolean;
}

export interface ArtComponent {
  (props: ArtProps): JSX.Element;
  displayName?: string;
  definition: ArtDefinition;
}

function renderNode(artName: string, node: ArtNode, key: number): ReactNode {
  const children = artNodeChildren(node).map((child, index) => renderNode(artName, child, index));
  return createElement('span', { key, className: artPartClass(artName, artNodeName(node)) }, ...children);
}

function renderArt(definition: ArtDefinition, props: ArtProps): JSX.Element {
  assertArtName(definition.name);
  const { size, label = definition.label, decorative = false, className, style, ...rest } = props;
  const sized: CSSProperties | undefined =
    size === undefined
      ? style
      : ({ ...style, '--fui-art-size': artSizeValue(size) } as CSSProperties);
  return createElement(
    'span',
    {
      ...rest,
      className: `fui-art fui-art-${definition.name}${className ? ` ${className}` : ''}`,
      style: sized,
      'data-festive-art': definition.name,
      'data-festive-symbol': definition.symbol,
      ...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label }),
    },
    definition.parts.map((part, index) => renderNode(definition.name, part, index)),
  );
}

/** Turn an illustration definition into a React component. */
export function createArt(definition: ArtDefinition): ArtComponent {
  const Art = ((props: ArtProps) => renderArt(definition, props)) as ArtComponent;
  Art.displayName = `Art(${definition.name})`;
  Art.definition = definition;
  return Art;
}

export interface CssArtProps extends ArtProps {
  /** An illustration name such as `snowman`, or a definition of your own. */
  art: string | ArtDefinition;
}

/**
 * Render an illustration by name.
 *
 *   <CssArt art="snowman" size="10rem" />
 *
 * Looking up by name includes every illustration's (small) definition in the
 * bundle. To include only one, pass its definition: `<CssArt art={snowman} />`.
 */
export function CssArt({ art, ...props }: CssArtProps): JSX.Element | null {
  const definition = typeof art === 'string' ? getArt(art) : art;
  if (!definition) return null;
  return renderArt(definition, props);
}

export const SantaArt = /*#__PURE__*/ createArt(santa);
export const SnowmanArt = /*#__PURE__*/ createArt(snowman);
export const ChristmasTreeArt = /*#__PURE__*/ createArt(christmasTree);
export const ReindeerArt = /*#__PURE__*/ createArt(reindeer);
export const GingerbreadHouseArt = /*#__PURE__*/ createArt(gingerbreadHouse);
export const NativityArt = /*#__PURE__*/ createArt(nativity);
export const HanukkiahArt = /*#__PURE__*/ createArt(hanukkiah);
export const KinaraArt = /*#__PURE__*/ createArt(kinara);
export const GiftBoxesArt = /*#__PURE__*/ createArt(giftBoxes);
export const SnowGlobeArt = /*#__PURE__*/ createArt(snowGlobe);
export const LanternArt = /*#__PURE__*/ createArt(lantern);
