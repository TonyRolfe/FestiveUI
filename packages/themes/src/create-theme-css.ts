import type { ColorToken, FestiveProperty } from '@festive-ui/core';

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
  return typeof value === 'string' ? value : `light-dark(${value[0]}, ${value[1]})`;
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
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    throw new Error(`FestiveUI: theme id "${id}" must be lower-case letters, digits and hyphens.`);
  }
  const lines: string[] = [];
  for (const [name, value] of Object.entries(colors)) {
    if (value !== undefined) lines.push(`--festive-${name}: ${colorValue(value as ThemeColor)};`);
  }
  for (const [name, value] of Object.entries(tokens)) {
    if (value !== undefined) lines.push(`${name}: ${value};`);
  }
  const indent = layer ? '    ' : '  ';
  const rule = `${layer ? '  ' : ''}[data-festive-theme="${id}"] {\n${lines.map((l) => indent + l).join('\n')}\n${layer ? '  ' : ''}}`;
  return layer ? `@layer festive.themes {\n${rule}\n}\n` : `${rule}\n`;
}
