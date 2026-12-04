import type { CSSProperties, HTMLAttributes } from 'react';
import { cx, decorationAtLeast } from '@festive-ui/core';
import type { DecorationIntensity } from '@festive-ui/core';
import { HolidayIcon } from '@festive-ui/icons';
import { CssArt } from '@festive-ui/css-art/react';
import { useHoliday, useHolidayTheme } from '../provider';
import { Effect } from '../effects/Effect';
import { resolveAmbientEffect } from './ambient';

export interface ThemeSceneProps extends HTMLAttributes<HTMLDivElement> {
  /** Cover the viewport instead of the parent. */
  viewport?: boolean;
  /** Cap ambient layers. Omit to use the theme list (scaled by decoration). */
  effectLimit?: number;
  /** Cap floating icons. Defaults based on decoration intensity. */
  iconLimit?: number;
  /** Show the theme's primary CSS illustration. Defaults to true at moderate+. */
  showArt?: boolean;
}

function iconBudget(decor: DecorationIntensity): number {
  if (!decorationAtLeast(decor, 'moderate')) return 0;
  if (decor === 'moderate') return 3;
  if (decor === 'festive') return 5;
  return 6;
}

function effectBudget(decor: DecorationIntensity, requested: number | undefined, available: number): number {
  if (requested !== undefined) return requested;
  if (decor === 'none') return 0;
  if (decor === 'subtle') return 1;
  if (decor === 'moderate') return 2;
  return available;
}

/**
 * A themed decorative scene: ambient effects, floating emblem icons, and
 * optional CSS art from the active holiday theme. Remounts when theme,
 * decoration, or animation settings change so motion restarts cleanly.
 */
export function ThemeScene({
  viewport,
  effectLimit,
  iconLimit,
  showArt,
  className,
  style,
  ...rest
}: ThemeSceneProps) {
  const definition = useHolidayTheme();
  const { theme: themeId, decorations, animations, effectiveDecorations } = useHoliday();
  const remountKey = `${themeId}-${decorations}-${animations}`;

  if (!definition) return null;

  const ambient = definition.ambient ?? [];
  const effectsToShow = ambient.slice(0, effectBudget(effectiveDecorations, effectLimit, ambient.length));
  const iconsToShow = definition.icons.slice(0, iconLimit ?? iconBudget(effectiveDecorations));
  const artName = definition.art[0];
  const includeArt =
    showArt ?? (decorationAtLeast(effectiveDecorations, 'moderate') && Boolean(artName));
  const includeLights = ambient.includes('lights') && decorationAtLeast(effectiveDecorations, 'subtle');

  return (
    <div
      key={remountKey}
      className={cx('fui-theme-scene', viewport && 'fui-theme-scene--viewport', className)}
      style={style}
      aria-hidden="true"
      {...rest}
    >
      <div className="fui-theme-scene__effects">
        {effectsToShow.map((name) => (
          <Effect key={name} name={resolveAmbientEffect(name)} className="fui-fx" />
        ))}
        {includeLights && !effectsToShow.includes('lights') ? (
          <Effect name="lights" className="fui-fx" />
        ) : null}
      </div>

      {iconsToShow.length > 0 ? (
        <div className="fui-theme-scene__icons">
          {iconsToShow.map((name, index) => (
            <span
              key={name}
              className="fui-theme-scene__icon"
              style={{ '--fui-scene-i': index } as CSSProperties}
            >
              <HolidayIcon name={name} size="1em" />
            </span>
          ))}
        </div>
      ) : null}

      {includeArt && artName ? (
        <div className="fui-theme-scene__art">
          <CssArt art={artName} size="11rem" decorative />
        </div>
      ) : null}
    </div>
  );
}
