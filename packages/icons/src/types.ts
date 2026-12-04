import type { CSSProperties, JSX, SVGAttributes } from 'react';

/** How the icon library is organised for browsing. */
export const ICON_CATEGORIES = [
  'religious',
  'cultural',
  'commercial',
  'seasonal',
  'food',
  'decorations',
  'celebration',
  'winter-weather',
] as const;
export type IconCategory = (typeof ICON_CATEGORIES)[number];

export const ICON_CATEGORY_LABELS: Readonly<Record<IconCategory, string>> = {
  religious: 'Religious',
  cultural: 'Cultural',
  commercial: 'Commercial',
  seasonal: 'Seasonal',
  food: 'Food and beverages',
  decorations: 'Decorations',
  celebration: 'Celebration',
  'winter-weather': 'Winter weather',
};

/** The symbol category used for filtering. Mirrors SymbolCategory in @festive-ui/core. */
export type IconSymbol = 'religious' | 'cultural' | 'commercial' | 'seasonal';

export type IconVariant = 'outline' | 'filled' | 'multicolor';

/**
 * The part a shape plays in the drawing. Variants are derived from roles, so
 * each icon is drawn once.
 *
 *   a to f       closed masses. Outline: stroked. Filled: solid `a`, the rest
 *                tints of it. Multicolour: each takes its own palette colour.
 *                By convention `c` is the flame or light source, which is
 *                what the `flicker` animation moves.
 *   l            a line that is only ever stroked (rays, strings, stems).
 *   k            detail drawn on top of a mass. Stroked in the ink colour in
 *                outline and multicolour; knocked out in the filled variant.
 */
export type IconRole = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'l' | 'k';

/** The roles that are closed, fillable masses. */
export type IconMassRole = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

/**
 * One shape, as a plain tuple so that unused icons can be tree-shaken:
 *
 *   [role, d]                         path
 *   [role, 'c', cx, cy, r]            circle
 *   [role, 'r', x, y, w, h, rx?]      rectangle
 *   [role, 'e', cx, cy, rx, ry]       ellipse
 */
export type IconShape =
  | readonly [role: IconRole, d: string]
  | readonly [role: IconRole, kind: 'c', cx: number, cy: number, r: number]
  | readonly [role: IconRole, kind: 'r', x: number, y: number, w: number, h: number, rx?: number]
  | readonly [role: IconRole, kind: 'e', cx: number, cy: number, rx: number, ry: number];

/** Built-in motions for the `animated` prop. Defined in `icons.css`. */
export type IconAnimation =
  | 'twinkle'
  | 'spin'
  | 'sway'
  | 'flicker'
  | 'bounce'
  | 'float'
  | 'ring'
  | 'pulse'
  | 'pop';

export interface IconMeta {
  /** Kebab-case name, unique across the library. */
  name: string;
  category: IconCategory;
  /** Which symbol filter hides this icon. */
  symbol: IconSymbol;
  /** Search keywords. */
  tags: readonly string[];
  /** Motion used when `animated` is set. Defaults to `pulse`. */
  animation?: IconAnimation;
  /** Default multicolour palette, by role. */
  colors: Partial<Record<IconMassRole, string>>;
  /** Default ink (line) colour in the multicolour variant. Defaults to currentColor. */
  ink?: string;
}

export interface IconDefinition extends IconMeta {
  shapes: readonly IconShape[];
}

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'children' | 'name'> {
  /** Width and height. A number is pixels; a string is any CSS length. Default `1em`. */
  size?: number | string;
  /** Default `outline`. */
  variant?: IconVariant;
  /** Play the icon's motion. Honours the scope's animation settings and reduced-motion. */
  animated?: boolean;
  /**
   * Accessible name. With a label the icon is exposed as an image; without
   * one it is treated as decoration and hidden from assistive technology.
   */
  label?: string;
  /** Stroke width in grid units (the grid is 24 units). Default 1.5. */
  strokeWidth?: number;
  style?: CSSProperties;
}

export interface IconComponent {
  (props: IconProps): JSX.Element;
  displayName?: string;
  /** Metadata for catalogues and search. */
  meta: IconMeta;
  /** The drawing itself, for tooling such as exporting raw SVG. */
  shapes: readonly IconShape[];
}
