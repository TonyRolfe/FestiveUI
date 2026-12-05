import type { ArtDefinition, ArtNode } from './types';

const IDENTIFIER = /^[a-z0-9][a-z0-9-]*$/;

export function assertArtName(value: string): void {
  if (typeof value !== 'string' || !IDENTIFIER.test(value)) {
    throw new Error(`FestiveUI: invalid CSS art name "${value}".`);
  }
}

function assertPartIdentifier(value: string): void {
  if (typeof value !== 'string') throw new Error(`FestiveUI: invalid CSS art part name "${value}".`);
  const segments = value.split('--');
  if (segments.length > 2 || segments.some((segment) => !IDENTIFIER.test(segment))) {
    throw new Error(`FestiveUI: invalid CSS art part name "${value}".`);
  }
}

/** The class list for one part: `'arm arm--left'` becomes two namespaced classes. */
export function artPartClass(artName: string, part: string): string {
  assertArtName(artName);
  return part
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      assertPartIdentifier(token);
      return `fui-art-${artName}__${token}`;
    })
    .join(' ');
}

export function artNodeName(node: ArtNode): string {
  return typeof node === 'string' ? node : node[0];
}

export function artNodeChildren(node: ArtNode): readonly ArtNode[] {
  return typeof node === 'string' ? [] : (node.slice(1) as ArtNode[]);
}

export interface RenderArtOptions {
  /** Any CSS length. Numbers are pixels. Defaults to the stylesheet's size. */
  size?: number | string;
  /** Accessible description. Defaults to the illustration's own label. */
  label?: string;
  /** Hide the illustration from assistive technology. */
  decorative?: boolean;
  /** Extra classes for the root element. */
  className?: string;
}

const escapeAttribute = (value: string): string => {
  if (typeof value !== 'string') throw new Error('FestiveUI: HTML attribute values must be strings.');
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

function hasBalancedParentheses(value: string): boolean {
  let depth = 0;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (char === '(') depth += 1;
    if (char === ')') {
      depth -= 1;
      if (depth === 0 && index !== value.length - 1) return false;
    }
  }
  return depth === 0;
}

/** Validate a CSS length without depending on a browser CSS parser. */
export function artSizeValue(size: number | string): string {
  if (typeof size === 'number') {
    if (!Number.isFinite(size) || size < 0) throw new Error('FestiveUI: CSS art size must be a finite, non-negative number.');
    return `${size}px`;
  }
  if (typeof size !== 'string') throw new Error('FestiveUI: CSS art size must be a number or string.');
  const value = size.trim();
  if (
    value.length === 0 ||
    value.length > 256 ||
    /[;{}<>"'\\]/.test(value) ||
    value.includes('/*') ||
    /(?:url|src|image-set)\s*\(/i.test(value) ||
    !/^(?:0|(?:\d*\.)?\d+(?:px|rem|em|%|vw|vh|vmin|vmax|ch|ex|cm|mm|q|in|pt|pc)|(?:calc|min|max|clamp|var)\(.+\))$/is.test(value) ||
    !hasBalancedParentheses(value)
  ) {
    throw new Error(`FestiveUI: invalid CSS art size "${size}".`);
  }
  return value;
}

function renderNode(artName: string, node: ArtNode): string {
  const children = artNodeChildren(node)
    .map((child) => renderNode(artName, child))
    .join('');
  return `<span class="${artPartClass(artName, artNodeName(node))}">${children}</span>`;
}

/**
 * Render an illustration to an HTML string, for server templates, static
 * sites and anything that is not React. Load the matching stylesheet from
 * `@festive-ui/css-art`.
 */
export function renderArtHtml(definition: ArtDefinition, options: RenderArtOptions = {}): string {
  const { size, label = definition.label, decorative = false, className } = options;
  assertArtName(definition.name);
  const classes = ['fui-art', `fui-art-${definition.name}`, className].filter(Boolean).join(' ');
  const length = size === undefined ? undefined : artSizeValue(size);
  const style = length ? ` style="--fui-art-size: ${escapeAttribute(length)}"` : '';
  const a11y = decorative ? ' aria-hidden="true"' : ` role="img" aria-label="${escapeAttribute(label)}"`;
  const parts = definition.parts.map((part) => renderNode(definition.name, part)).join('');
  return `<span class="${escapeAttribute(classes)}" data-festive-art="${escapeAttribute(definition.name)}" data-festive-symbol="${escapeAttribute(definition.symbol)}"${a11y}${style}>${parts}</span>`;
}
