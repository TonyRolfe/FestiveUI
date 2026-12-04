import type { HTMLAttributes } from 'react';
import { cx } from '@festive-ui/core';
import type { AmbientEffect } from '@festive-ui/themes';
import { useHoliday, useHolidayTheme } from '../provider';
import { Effect } from '../effects/Effect';
import { resolveAmbientEffect } from './ambient';

export interface AtmosphereProps extends HTMLAttributes<HTMLDivElement> {
  /** Effects to show. Defaults to the active theme's `ambient` list. */
  effects?: readonly AmbientEffect[];
  /** Cover the viewport instead of the parent. */
  viewport?: boolean;
  /** How many effects from the list to layer. Defaults to 2. */
  limit?: number;
}

/**
 * Ambient holiday atmosphere for a region. Place it inside a positioned host
 * (for example `.fui-fx-host` or `.fui-canvas`). Effects never take pointer events.
 *
 * Remounts when theme, decoration, or animation settings change so CSS
 * animations restart from the beginning.
 */
export function Atmosphere({ effects, viewport, limit = 2, className, ...rest }: AtmosphereProps) {
  const theme = useHolidayTheme();
  const { theme: themeId, decorations, animations } = useHoliday();
  const list = (effects ?? theme?.ambient ?? []).slice(0, limit);
  const remountKey = `${themeId}-${decorations}-${animations}`;

  if (list.length === 0) return null;

  return (
    <div
      key={remountKey}
      className={cx('fui-atmosphere', viewport && 'fui-atmosphere--viewport', className)}
      aria-hidden="true"
      {...rest}
    >
      {list.map((name) => (
        <Effect key={name} name={resolveAmbientEffect(name)} className="fui-fx" />
      ))}
    </div>
  );
}
