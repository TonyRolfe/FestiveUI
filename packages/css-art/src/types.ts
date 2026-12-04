import type { SymbolCategory } from '@festive-ui/core';

/**
 * One part of an illustration: a name, or a name followed by child parts.
 *
 *   'hat'                       <span class="fui-art-snowman__hat"></span>
 *   'arm arm--left'             <span class="fui-art-snowman__arm fui-art-snowman__arm--left"></span>
 *   ['head', 'eyes', 'nose']    a head containing eyes and a nose
 *
 * Every illustration is built from empty elements like these and drawn
 * entirely in CSS: no images, no SVG.
 */
export type ArtNode = string | readonly [string, ...ArtNode[]];

export interface ArtDefinition {
  /** Lower-case, hyphenated. The root class is `fui-art-<name>`. */
  name: string;
  title: string;
  /** Default accessible description, written for someone who cannot see it. */
  label: string;
  /** Symbol category, so applications can filter the illustration. */
  symbol: SymbolCategory;
  /** True when the illustration has motion. It always has a finished still frame. */
  animated: boolean;
  /** The elements that make up the drawing, back to front. */
  parts: readonly ArtNode[];
}

/** Helper that gives type checking when authoring an illustration. */
export function defineArt<T extends ArtDefinition>(definition: T): T {
  return definition;
}
