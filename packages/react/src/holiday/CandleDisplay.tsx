import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '@festive-ui/core';
import type { CandleArrangement } from '@festive-ui/themes';
import { useHolidayTheme } from '../provider';

export interface CandleDisplayProps extends HTMLAttributes<HTMLDivElement> {
  /** Arrangement to render. Defaults to the active theme's `candles`. */
  arrangement?: CandleArrangement;
  /**
   * How many steps of `lightingOrder` have been lit (0 = only `alwaysLit`).
   * Defaults to every candle lit.
   */
  litCount?: number;
}

/**
 * Theme-driven candle arrangement: hanukkiah, kinara, Advent wreath candles,
 * diyas or a plain row. Lighting order and raised candles come from the theme.
 */
export function CandleDisplay({ arrangement, litCount, className, ...rest }: CandleDisplayProps) {
  const theme = useHolidayTheme();
  const spec = arrangement ?? theme?.candles;
  if (!spec) return null;

  const max = litCount ?? spec.lightingOrder.length;
  const lit = new Set<number>([
    ...(spec.alwaysLit ?? []),
    ...spec.lightingOrder.slice(0, Math.max(0, max)),
  ]);

  return (
    <div
      className={cx('fui-candles', `fui-candles--${spec.kind}`, className)}
      role="img"
      aria-label={spec.label}
      {...rest}
    >
      <p className="fui-candles__label">{spec.label}</p>
      <div className="fui-candles__holder">
        {spec.candles.map((candle, index) => {
          const isLit = lit.has(index);
          const absent = spec.unlit === 'absent' && !isLit && !(spec.alwaysLit ?? []).includes(index);
          return (
            <div
              key={index}
              className="fui-candles__slot"
              data-lit={isLit && !absent}
              data-raised={candle.raised || undefined}
              data-absent={absent || undefined}
              title={candle.label}
            >
              <span
                className="fui-candles__candle"
                style={{ '--fui-candle-color': candle.color } as CSSProperties}
              />
              <span className="fui-candles__flame" aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
