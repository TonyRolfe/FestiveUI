import { createElement } from 'react';
import type { HTMLAttributes, JSX } from 'react';
import { cx } from '@festive-ui/core';
import { getEffect } from '@festive-ui/animations';
import type { EffectDefinition } from '@festive-ui/animations';

export interface EffectProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Effect name from `@festive-ui/animations`, for example `snow` or `frost`. */
  name: string;
  /** Extra modifier class names from the catalogue, for example `fui-fx-snow--heavy`. */
  modifiers?: readonly string[];
  /** Override the catalogue's suggested decoration level. */
  decor?: EffectDefinition['decor'];
  /** Cover the viewport instead of the host. Overlay effects only. */
  viewport?: boolean;
  /** Paint behind the host content. Overlay effects only. */
  behind?: boolean;
}

/**
 * Render a FestiveUI visual effect.
 *
 * Overlay effects (`snow`, `stars`, …) should sit inside a `.fui-fx-host`
 * (or any `position: relative` parent). Surface effects (`frost`, `snowcap`, …)
 * are meant to be composed onto an existing element via `className` instead —
 * this component still works for demos.
 */
export function Effect({
  name,
  modifiers,
  decor,
  viewport,
  behind,
  className,
  style,
  ...rest
}: EffectProps): JSX.Element | null {
  const definition = getEffect(name);
  if (!definition) return null;

  const particles =
    definition.particles && definition.particles > 0
      ? Array.from({ length: definition.particles }, (_, index) => createElement('i', { key: index }))
      : null;

  const classes = cx(
    definition.kind === 'overlay' && 'fui-fx',
    definition.className,
    ...(modifiers ?? []),
    viewport && 'fui-fx--viewport',
    behind && 'fui-fx--behind',
    className,
  );

  const element = definition.kind === 'element' ? 'span' : 'div';

  return createElement(
    element,
    {
      ...rest,
      className: classes,
      style,
      'aria-hidden': true,
      'data-festive-decor': decor ?? definition.decor,
      'data-festive-symbol': definition.symbol,
    },
    particles,
  );
}
