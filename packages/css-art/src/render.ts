import type { ArtDefinition, ArtNode } from './types';

/** The class list for one part: `'arm arm--left'` becomes two namespaced classes. */
export function artPartClass(artName: string, part: string): string {
  return part
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => `fui-art-${artName}__${token}`)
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

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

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
  const classes = ['fui-art', `fui-art-${definition.name}`, className].filter(Boolean).join(' ');
  const length = typeof size === 'number' ? `${size}px` : size;
  const style = length ? ` style="--fui-art-size: ${escapeAttribute(length)}"` : '';
  const a11y = decorative ? ' aria-hidden="true"' : ` role="img" aria-label="${escapeAttribute(label)}"`;
  const parts = definition.parts.map((part) => renderNode(definition.name, part)).join('');
  return `<span class="${classes}" data-festive-art="${definition.name}" data-festive-symbol="${definition.symbol}"${a11y}${style}>${parts}</span>`;
}
