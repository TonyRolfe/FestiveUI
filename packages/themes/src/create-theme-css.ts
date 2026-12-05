import { COLOR_TOKENS, assertSafeCssValue, isFestiveProperty } from '@festive-ui/core';
import type { ColorToken, FestiveProperty } from '@festive-ui/core';

const colorTokens = new Set<string>(COLOR_TOKENS);
const COLOR_VALUE = /^(?:#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})|[a-z][a-z-]*|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark|var|(?:repeating-)?(?:linear|radial|conic)-gradient)\(.+\))$/is;

function assertColorValue(value: unknown, context: string): asserts value is string {
  if (typeof value !== 'string') throw new Error(`FestiveUI: ${context} must be a string.`);
  assertSafeCssValue(value, context);
  if (!COLOR_VALUE.test(value.trim())) throw new Error(`FestiveUI: invalid ${context}.`);
}

/** A colour for one mode, or a `[light, dark]` pair. */
export type ThemeColor = string | readonly [light: string, dark: string];

export interface ThemeCssInput {
  /** Value of `data-festive-theme`. */
  id: string;
  /** Colour tokens. A pair becomes `light-dark(light, dark)`. */
  colors?: Partial<Record<ColorToken, ThemeColor>>;
  /** Any other tokens, by full custom property name. */
  tokens?: Partial<Record<FestiveProperty, string>>;
  /** Wrap the rule in `@layer festive.themes` (default) so scope modifiers can still override it. */
  layer?: boolean;
}

function colorValue(value: ThemeColor): string {
  if (typeof value === 'string') {
    assertColorValue(value, 'theme color');
    return value;
  }
  if (!Array.isArray(value) || value.length !== 2) throw new Error('FestiveUI: a theme color pair must contain exactly light and dark values.');
  assertColorValue(value[0], 'light theme color');
  assertColorValue(value[1], 'dark theme color');
  return `light-dark(${value[0]}, ${value[1]})`;
}

/**
 * Generate the stylesheet for a custom theme. Use it at build time to write
 * a `.css` file, or at runtime to fill a `<style>` element.
 *
 *   createThemeCss({
 *     id: 'lunar-new-year',
 *     colors: { primary: ['#b3121d', '#ff8a8f'], 'on-primary': ['#ffffff', '#3a0508'] },
 *     tokens: { '--festive-font-display': 'var(--festive-font-serif)' },
 *   })
 */
export function createThemeCss(input: ThemeCssInput): string {
  const { id, colors = {}, tokens = {}, layer = true } = input;
  if (typeof id !== 'string') throw new Error('FestiveUI: theme id must be a string.');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    throw new Error(`FestiveUI: theme id "${id}" must be lower-case letters, digits and hyphens.`);
  }
  if (typeof layer !== 'boolean') throw new Error('FestiveUI: theme layer must be a boolean.');
  const lines: string[] = [];
  for (const [name, value] of Object.entries(colors)) {
    if (!colorTokens.has(name)) throw new Error(`FestiveUI: unknown color token "${name}".`);
    if (value !== undefined) lines.push(`--festive-${name}: ${colorValue(value as ThemeColor)};`);
  }
  for (const [name, value] of Object.entries(tokens)) {
    if (!isFestiveProperty(name)) throw new Error(`FestiveUI: invalid custom property "${name}".`);
    if (value !== undefined) {
      assertSafeCssValue(value, `theme token "${name}"`);
      lines.push(`${name}: ${value};`);
    }
  }
  const indent = layer ? '    ' : '  ';
  const rule = `${layer ? '  ' : ''}[data-festive-theme="${id}"] {\n${lines.map((l) => indent + l).join('\n')}\n${layer ? '  ' : ''}}`;
  return layer ? `@layer festive.themes {\n${rule}\n}\n` : `${rule}\n`;
}
