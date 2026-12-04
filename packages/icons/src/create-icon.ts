import { createElement, type CSSProperties } from 'react';
import type {
  IconComponent,
  IconDefinition,
  IconMassRole,
  IconMeta,
  IconProps,
  IconRole,
  IconShape,
  IconVariant,
} from './types';

const MASS_ROLES: readonly IconRole[] = ['a', 'b', 'c', 'd', 'e', 'f'];

/** Opacity of each mass in the filled variant. `a` is solid; the others are tints of it. */
const FILLED_OPACITY: Readonly<Record<string, number>> = { a: 1, b: 0.38, c: 0.62, d: 0.2, e: 0.82, f: 0.5 };

/**
 * Colours are applied as inline styles that read custom properties, so an
 * icon renders correctly with no stylesheet loaded and can still be
 * recoloured from CSS:
 *
 *   --festive-icon-a ... -f           multicolour palette
 *   --festive-icon-ink                line colour in multicolour (default currentColor)
 *   --festive-icon-knockout           detail colour in filled (default the surface colour)
 */
function shapeStyle(role: IconRole, variant: IconVariant, meta: IconMeta): CSSProperties | undefined {
  if (variant === 'outline') return undefined;

  if (variant === 'filled') {
    if (role === 'l') return undefined;
    if (role === 'k') {
      return { stroke: 'var(--festive-icon-knockout, var(--festive-surface, Canvas))' };
    }
    return { fill: 'currentColor', fillOpacity: FILLED_OPACITY[role] };
  }

  const ink = `var(--festive-icon-ink, ${meta.ink ?? 'currentColor'})`;
  if (MASS_ROLES.includes(role)) {
    const fallback = meta.colors[role as IconMassRole] ?? 'currentColor';
    const fill = `var(--festive-icon-${role}, ${fallback})`;
    // Role c is the light source. Flames and bulbs are often smaller than the
    // stroke, so stroke them in their own colour or the fill disappears.
    if (role === 'c') return { fill, stroke: fill };
    return { fill, stroke: ink };
  }
  return { stroke: ink };
}

function renderShape(shape: IconShape, index: number, variant: IconVariant, meta: IconMeta) {
  const role = shape[0];
  const common = {
    key: index,
    className: `fui-icon__${role}`,
    style: shapeStyle(role, variant, meta),
  };
  if (shape.length === 2) {
    return createElement('path', { ...common, d: shape[1] });
  }
  switch (shape[1]) {
    case 'c':
      return createElement('circle', { ...common, cx: shape[2], cy: shape[3], r: shape[4] });
    case 'r':
      return createElement('rect', {
        ...common,
        x: shape[2],
        y: shape[3],
        width: shape[4],
        height: shape[5],
        rx: shape[6] || undefined,
      });
    case 'e':
      return createElement('ellipse', { ...common, cx: shape[2], cy: shape[3], rx: shape[4], ry: shape[5] });
  }
}

function toPascalCase(name: string): string {
  return name.replace(/(^|-)([a-z0-9])/g, (_, __, ch: string) => ch.toUpperCase());
}

/**
 * Create an icon component from a definition.
 *
 * Call sites are marked `/*#__PURE__*\/` and definitions are plain data, so a
 * bundler drops every icon an application does not import.
 */
export function createIcon(definition: IconDefinition): IconComponent {
  const { shapes, ...meta } = definition;

  const Icon = (({
    size = '1em',
    variant = 'outline',
    animated = false,
    label,
    strokeWidth = 1.5,
    className,
    style,
    ...rest
  }: IconProps) => {
    const classes = ['fui-icon', `fui-icon--${variant}`];
    if (animated) classes.push('fui-icon--animated');
    if (className) classes.push(className);

    const accessibility = label
      ? { role: 'img', 'aria-label': label }
      : { 'aria-hidden': true as const, focusable: 'false' as const };

    return createElement(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: classes.join(' '),
        style,
        'data-festive-icon': meta.name,
        'data-festive-symbol': meta.symbol,
        'data-festive-anim': animated ? (meta.animation ?? 'pulse') : undefined,
        ...accessibility,
        ...rest,
      },
      shapes.map((shape, index) => renderShape(shape, index, variant, meta)),
    );
  }) as unknown as IconComponent;

  Icon.displayName = `${toPascalCase(meta.name)}Icon`;
  Icon.meta = meta;
  Icon.shapes = shapes;
  return Icon;
}
